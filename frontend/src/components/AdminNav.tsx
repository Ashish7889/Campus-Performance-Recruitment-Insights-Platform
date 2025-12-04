import { Link } from 'react-router-dom';

export const AdminNav = () => (
  <nav className="bg-white shadow p-4 mb-6">
    <div className="flex gap-4">
      <Link to="/admin" className="text-blue-600 hover:underline">Dashboard</Link>
      <Link to="/admin/upload" className="text-blue-600 hover:underline">Upload</Link>
      <Link to="/admin/leaderboard" className="text-blue-600 hover:underline">Leaderboard</Link>
      <Link to="/admin/deepdive" className="text-blue-600 hover:underline">Deep Dive</Link>
      <Link to="/admin/ambassadors" className="text-blue-600 hover:underline">Ambassadors</Link>
    </div>
  </nav>
);
