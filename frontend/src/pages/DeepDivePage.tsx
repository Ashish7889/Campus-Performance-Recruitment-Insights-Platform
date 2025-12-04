import { useState, useEffect } from 'react';
import axios from 'axios';

interface Stats {
  total: number;
  avgScore: number;
  passed: number;
  failed: number;
  passCutoff: number;
}

export default function DeepDivePage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios.get('/api/tests/deepdive/stats')
      .then((res) => {
        setStats(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError('Failed to load Deep Dive stats');
        setLoading(false);
        console.error(err);
      });
  }, []);

  if (loading) return <div className="p-4">Loading Deep Dive stats...</div>;
  if (error) return <div className="p-4 text-red-500">{error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Deep Dive Test Summary</h1>
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-lg font-semibold">Total Tests</h2>
            <p className="text-2xl">{stats.total}</p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-lg font-semibold">Average Score</h2>
            <p className="text-2xl">{stats.avgScore.toFixed(1)}</p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-lg font-semibold">Passed</h2>
            <p className="text-2xl">{stats.passed}</p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-lg font-semibold">Failed</h2>
            <p className="text-2xl">{stats.failed}</p>
          </div>
        </div>
      )}
    </div>
  );
}
