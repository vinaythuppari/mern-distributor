import multer from "multer";
import csv from "csvtojson";
import ExcelJS from "exceljs";
import Task from "../models/Task.js";
import User from "../models/User.js";

const upload = multer({ dest: "uploads/" });

export const uploadFile = [
  upload.single("file"),
  async (req, res) => {
    try {
      const filePath = req.file.path;
      const fileExt = req.file.originalname.split(".").pop();

      let records = [];
      if (fileExt === "csv") {
        records = await csv().fromFile(filePath);
      } else if (fileExt === "xlsx" || fileExt === "xls") {
        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(filePath);
        const sheet = workbook.worksheets[0];
        sheet.eachRow((row, idx) => {
          if (idx === 1) return;
          records.push({ FirstName: row.getCell(1).value, Phone: row.getCell(2).value, Notes: row.getCell(3).value });
        });
      } else {
        return res.status(400).json({ message: "Invalid file format" });
      }

      const agents = await User.find({ role: "agent" });
      if (!agents.length) return res.status(400).json({ message: "No agents found" });

      const tasks = records.map((rec, i) => {
        const agent = agents[i % agents.length];
        return new Task({ firstName: rec.FirstName, phone: rec.Phone, notes: rec.Notes, assignedTo: agent._id });
      });

      await Task.insertMany(tasks);
      res.json({ message: "Tasks distributed successfully", tasks });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
];
