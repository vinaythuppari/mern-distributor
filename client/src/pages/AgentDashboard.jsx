import React, { useEffect, useState } from "react";
import axios from "../utils/axios.js";
import { toast } from "react-toastify";

const AgentDashboard = () => {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await axios.get("/agents/tasks");
      setTasks(res.data);
    } catch {
      toast.error("Failed to fetch tasks");
    }
  };

  const completeTask = async (taskId) => {
    try {
      await axios.put(`/tasks/${taskId}/complete`);
      toast.success("Task marked completed");
      fetchTasks();
    } catch {
      toast.error("Failed to update task");
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Agent Dashboard</h2>
      {tasks.length === 0 ? (
        <p>No tasks assigned.</p>
      ) : (
        <ul className="space-y-3">
          {tasks.map(task => (
            <li key={task._id} className="flex justify-between items-center p-3 border rounded-lg shadow-sm">
              <div>
                <h3 className="font-semibold">{task.firstName}</h3>
                <p className="text-gray-600">{task.notes}</p>
                <p className="text-gray-600">{task.phone}</p>
                <p className={`text-sm ${task.status === "completed" ? "text-green-600" : "text-yellow-600"}`}>
                  {task.status}
                </p>
              </div>
              {task.status === "pending" && (
                <button onClick={() => completeTask(task._id)}
                  className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600">
                  Mark Completed
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AgentDashboard;
