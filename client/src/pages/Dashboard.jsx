import React from 'react';
import { Link } from 'react-router-dom';
import FileUpload from '../components/FileUpload.jsx';

const Dashboard = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <div className="space-x-4">
        <Link to="/agents" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
          Manage Agents
        </Link>
        <FileUpload />
      </div>
    </div>
  );
};

export default Dashboard;
