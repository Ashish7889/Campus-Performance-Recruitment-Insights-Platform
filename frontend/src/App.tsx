import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import { useAuth } from './hooks/useAuth';
import { LoginPage } from './pages/LoginPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import UploadPage from './pages/UploadPage';
import LeaderboardPage from './pages/LeaderboardPage';
import DeepDivePage from './pages/DeepDivePage';
import AmbassadorPage from './pages/AmbassadorPage';
import RecruiterPage from './pages/RecruiterPage';

export const App: React.FC = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/admin"
        element={user && user.role === 'admin' ? <AdminDashboardPage /> : <Navigate to="/login" />}
      />
      <Route
        path="/admin/upload"
        element={user && user.role === 'admin' ? <UploadPage /> : <Navigate to="/login" />}
      />
      <Route
        path="/admin/leaderboard"
        element={user && user.role === 'admin' ? <LeaderboardPage /> : <Navigate to="/login" />}
      />
      <Route
        path="/admin/deepdive"
        element={user && user.role === 'admin' ? <DeepDivePage /> : <Navigate to="/login" />}
      />
      <Route
        path="/admin/ambassadors"
        element={user && user.role === 'admin' ? <AmbassadorPage /> : <Navigate to="/login" />}
      />
      <Route
        path="/recruiter"
        element={user && user.role === 'recruiter' ? <RecruiterPage /> : <Navigate to="/login" />}
      />
      <Route path="/" element={<Navigate to={user ? `/${user.role}` : '/login'} />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};
