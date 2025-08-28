import express from "express";
import { addAgent, getAgents, getAgentTasks } from "../controllers/agentController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();
router.post("/add", protect, addAgent);
router.get("/", protect, getAgents);
router.get("/tasks", protect, getAgentTasks);

export default router;
