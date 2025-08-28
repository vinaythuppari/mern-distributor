import dotenv from "dotenv";
import connectDB from "./config/db.js";
import User from "./models/User.js";
import bcrypt from "bcryptjs";

dotenv.config();  // load .env

const createAdmin = async () => {
  try {
    await connectDB();  // connect to MongoDB Atlas
    await User.deleteMany();
    const existing = await User.findOne({ email: "vinay@example.com" });
    if (existing) {
      console.log("⚠️ Admin already exists");
      process.exit(0);
    }
    await User.create({name:"vinay",mobile:12345890, email: "vinay@example.com",countryCode:91, password:"admin123" ,role:"admin"});
    console.log("✅ Admin user created");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error creating admin:", err.message);
    process.exit(1);
  }
};

createAdmin();
