import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Agents from "./pages/Agents.jsx";
import AgentDashboard from "./pages/AgentDashboard.jsx";
import { ToastContainer } from "react-toastify";
import { useAuth } from "./context/context.jsx";

function App() {
  const { token, role } = useAuth();
  const isAuth = !!token;

  return (
    <Router>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            isAuth ? (role === "admin" ? <Dashboard /> : <AgentDashboard />) : <Navigate to="/" />
          }
        />
        <Route
          path="/agents"
          element={isAuth && role === "admin" ? <Agents /> : <Navigate to="/" />}
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
