import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import axios from '../utils/axios.js';
import AgentForm from '../components/AgentForm.jsx';

const Agents = () => {
  const [agents, setAgents] = useState([]);

  const fetchAgents = async () => {
    try {
      const res = await axios.get('/agents');
      setAgents(res.data);
    } catch {
      toast.error('Failed to load agents');
    }
  };

  useEffect(() => { fetchAgents(); }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Agents</h1>
      <AgentForm refresh={fetchAgents} />
      <div className="mt-6">
        {agents.map(agent => (
          <div key={agent._id} className="border p-2 rounded mb-2">
            <p><strong>Name:</strong> {agent.name}</p>
            <p><strong>Email:</strong> {agent.email}</p>
            <p><strong>Mobile:</strong> {agent.mobile}</p>
            <p><strong>Country code:</strong> +{agent.countryCode}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Agents;
