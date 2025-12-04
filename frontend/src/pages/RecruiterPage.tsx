import { useState, useEffect } from 'react';
import axios from 'axios';

interface TopPerformer {
  studentId: string;
  score: number;
  percentile: number;
}

export default function RecruiterPage() {
  const [list, setList] = useState<TopPerformer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data; replace with real API call
    setList([
      { studentId: 'Alice', score: 95, percentile: 99 },
      { studentId: 'Bob', score: 88, percentile: 92 },
      { studentId: 'Charlie', score: 84, percentile: 85 },
    ]);
    setLoading(false);
  }, []);

  const exportCsv = () => {
    const csv = [
      ['Student', 'Score', 'Percentile'],
      ...list.map((r) => [r.studentId, r.score, r.percentile]),
    ]
      .map((row) => row.join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'top-performers.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (loading) return <div className="p-4">Loading recruiter view...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Top Performers (Recruiter View)</h1>
      <button
        onClick={exportCsv}
        className="bg-green-600 text-white px-4 py-2 rounded mb-4"
      >
        Export CSV
      </button>
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">Student</th>
            <th className="border px-4 py-2">Score</th>
            <th className="border px-4 py-2">Percentile</th>
          </tr>
        </thead>
        <tbody>
          {list.map((r) => (
            <tr key={r.studentId}>
              <td className="border px-4 py-2">{r.studentId}</td>
              <td className="border px-4 py-2 text-center">{r.score}</td>
              <td className="border px-4 py-2 text-center">{r.percentile}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
