import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../hooks/useAuth';

export default function UploadPage() {
  const { token } = useAuth();
  const [smartFile, setSmartFile] = useState<File | null>(null);
  const [deepFile, setDeepFile] = useState<File | null>(null);
  const [message, setMessage] = useState('');

  const upload = async (type: 'smart' | 'deepdive', file: File) => {
    if (!token) {
      setMessage('You must be logged in to upload');
      return;
    }
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await axios.post(`/api/upload/${type}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      });
      const { message: msg, count, topPerformer, percentilesGenerated } = res.data;
      const summary = `${msg} · ${count} rows processed${topPerformer ? ` · Top performer: ${topPerformer.name} (${topPerformer.score})` : ''}${percentilesGenerated ? ' · Percentiles generated' : ''}`;
      setMessage(summary);
    } catch (err: any) {
      setMessage(`Error: ${err.response?.data?.error || 'Upload failed'}`);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Upload Test CSVs</h1>

      <div className="mb-6">
        <h2 className="font-semibold mb-2">Smart Test CSV</h2>
        <input
          type="file"
          accept=".csv"
          onChange={(e) => setSmartFile(e.target.files?.[0] || null)}
          className="block w-full mb-2"
        />
        <button
          onClick={() => smartFile && upload('smart', smartFile)}
          disabled={!smartFile}
          className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Upload Smart CSV
        </button>
      </div>

      <div className="mb-6">
        <h2 className="font-semibold mb-2">Deep Dive CSV</h2>
        <input
          type="file"
          accept=".csv"
          onChange={(e) => setDeepFile(e.target.files?.[0] || null)}
          className="block w-full mb-2"
        />
        <button
          onClick={() => deepFile && upload('deepdive', deepFile)}
          disabled={!deepFile}
          className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Upload Deep Dive CSV
        </button>
      </div>

      {message && <div className="mt-4 p-2 bg-gray-100 rounded">{message}</div>}
    </div>
  );
}
