import React, { useState } from 'react';
import axios from '../utils/axios.js';
import { toast } from 'react-toastify';

const FileUpload = () => {
  const [file, setFile] = useState(null);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return toast.error('Please select a file');
    const formData = new FormData();
    formData.append('file', file);

    try {
      await axios.post('/tasks/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('File uploaded and tasks distributed');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    }
  };

  return (
    <form onSubmit={handleUpload} className="bg-white p-4 rounded shadow-md w-full max-w-md mt-4">
      <input type="file" onChange={e => setFile(e.target.files[0])} className="mb-2" />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Upload</button>
    </form>
  );
};

export default FileUpload;
