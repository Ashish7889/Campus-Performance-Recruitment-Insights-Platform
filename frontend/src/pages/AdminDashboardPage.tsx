import React, { useEffect, useState } from 'react';

import { useAuth } from '../hooks/useAuth';
import { AdminNav } from '../components/AdminNav';

interface SmartStats {
  total: number;
  avgScore: number;
  passed: number;
  failed: number;
  passCutoff: number;
}

interface Overview {
  content: string;
}

export const AdminDashboardPage: React.FC = () => {
  const { user, token, logout } = useAuth();
  const [overview, setOverview] = useState<Overview | null>(null);
  const [stats, setStats] = useState<SmartStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOverviewAndStats = async () => {
      if (!token) return;
      const headers = { Authorization: `Bearer ${token}` };
      const overviewRes = await fetch('http://localhost:5000/api/overview', { headers });
      const overviewData = await overviewRes.json();
      setOverview(overviewData);

      const statsRes = await fetch(
        'http://localhost:5000/api/tests/smart/stats?passCutoff=60',
        { headers }
      );
      const statsJson = await statsRes.json();
      setStats(statsJson);
      setLoading(false);
    };
    if (token) fetchOverviewAndStats();
  }, [token]);

  if (loading) return <div className="p-4">Loading...</div>;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <header className="bg-white shadow px-6 py-3 flex items-center justify-between">
        <h1 className="text-lg font-semibold text-slate-800">Admin Dashboard</h1>
        <div className="flex items-center gap-3 text-sm">
          <span className="text-slate-700">{user?.name} ({user?.role})</span>
          <button
            onClick={logout}
            className="rounded-md border border-slate-300 px-3 py-1 text-xs hover:bg-slate-200"
          >
            Logout
          </button>
        </div>
      </header>

      <AdminNav />

      <main className="flex-1 p-6 space-y-6">
        <section className="bg-white rounded-xl shadow p-4">
          <h2 className="text-sm font-semibold text-slate-800 mb-2">Pre-Placement Overview</h2>
          <div className="bg-white p-4 rounded shadow">{overview?.content}</div>
        </section>

        <section className="bg-white rounded-xl shadow p-4">
          <h2 className="text-sm font-semibold text-slate-800 mb-3">Smart Test Statistics</h2>
          {stats && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-slate-500">Total Tests</p>
                <p className="text-lg font-semibold text-slate-800">{stats.total}</p>
              </div>
              <div>
                <p className="text-slate-500">Average Score</p>
                <p className="text-lg font-semibold text-slate-800">
                  {stats.avgScore.toFixed(1)}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Passed</p>
                <p className="text-lg font-semibold text-emerald-700">{stats.passed}</p>
              </div>
              <div>
                <p className="text-slate-500">Failed</p>
                <p className="text-lg font-semibold text-rose-700">{stats.failed}</p>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};
