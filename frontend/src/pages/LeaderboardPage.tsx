import { useState, useEffect } from 'react';
import axios from 'axios';

interface Entry {
  rank: number;
  studentId: number;
  name: string;
  score: number;
  badge: string;
}

export default function LeaderboardPage() {
  const [data, setData] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios.get('/api/leaderboard')
      .then((res) => {
        setData(res.data || []);
        setLoading(false);
      })
      .catch((err) => {
        setError('Failed to load leaderboard');
        setLoading(false);
        console.error(err);
      });
  }, []);

  if (loading) return <div className="p-4">Loading leaderboard...</div>;
  if (error) return <div className="p-4 text-red-500">{error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Leaderboard</h1>
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">Rank</th>
            <th className="border px-4 py-2">Student Name</th>
            <th className="border px-4 py-2">Score</th>
            <th className="border px-4 py-2">Badge</th>
          </tr>
        </thead>
        <tbody>
          {data.map((entry) => (
            <tr key={entry.rank}>
              <td className="border px-4 py-2 text-center">{entry.rank}</td>
              <td className="border px-4 py-2">{entry.name}</td>
              <td className="border px-4 py-2 text-center">{entry.score}</td>
              <td className="border px-4 py-2 text-center">{entry.badge}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
