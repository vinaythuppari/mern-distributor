import User from "../models/User.js";
import Task from "../models/Task.js";

export const addAgent = async (req, res) => {
  try {
    const { name, email, mobile, password, countryCode } = req.body;
    const agent = await User.create({ name, email, mobile, password, countryCode, role: "agent" });
    res.json({ message: "Agent created", agent });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getAgents = async (req, res) => {
  const agents = await User.find({ role: "agent" });
  res.json(agents);
};

export const getAgentTasks = async (req, res) => {
  const tasks = await Task.find({ assignedTo: req.user._id });
  res.json(tasks);
};
