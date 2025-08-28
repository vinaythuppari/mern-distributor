import React, { useState } from 'react';
import axios from '../utils/axios.js';
import { toast } from 'react-toastify';

const AgentForm = ({ refresh }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [countryCode, setCountryCode] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !mobile || !password || !countryCode) {
      return toast.error("Please fill all fields");
    }

    try {
      await axios.post('/agents/add', { name, email, mobile, password, countryCode });
      toast.success('Agent added');
      setName(''); setEmail(''); setMobile(''); setPassword(''); setCountryCode('');
      refresh();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add agent');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow-md w-full max-w-md mb-4">
      <h2 className="text-xl font-bold mb-2">Add Agent</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} className="w-full p-2 mb-2 border rounded" />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="w-full p-2 mb-2 border rounded" />
      <input placeholder="Mobile" value={mobile} onChange={e => setMobile(e.target.value)} className="w-full p-2 mb-2 border rounded" />
      <input placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="w-full p-2 mb-2 border rounded" />
      <input placeholder="Country code" value={countryCode} onChange={e => setCountryCode(e.target.value)} className="w-full p-2 mb-2 border rounded" />
      <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Add Agent</button>
    </form>
  );
};

export default AgentForm;
