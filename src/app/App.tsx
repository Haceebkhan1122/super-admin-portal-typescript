import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Login from './components/Login';
import ForgotPassword from './components/ForgotPassword';
import AdminLayout from './components/AdminLayout';
import Dashboard from './components/Dashboard';
import UsersPage from './components/UsersPage';
import { useState } from 'react';
import { getToken, removeToken } from '../utils/auth';
import     "../styles/global.css"
export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(!!getToken());
  const navigate = useNavigate()

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => {
    setIsAuthenticated(false);
    removeToken();
  };
  const onBackToLogin = () => {
    navigate('/login')
  }

  return (
    <Routes>
      {/* Public routes */}
      <Route
        path="/login"
        element={!isAuthenticated ? <Login onLogin={handleLogin} /> : <Navigate to="/dashboard" />}
      />
      <Route
        path="/forgot-password"
        element={!isAuthenticated ? <ForgotPassword onBackToLogin={onBackToLogin} /> : <Navigate to="/dashboard" />}
      />

      {/* Protected dashboard route */}
      <Route
        path="/dashboard"
        element={isAuthenticated ? <AdminLayout onLogout={handleLogout} defaultPage="dashboard" /> : <Navigate to="/login" />}
      />

      {/* Protected users route */}
      <Route
        path="/users"
        element={isAuthenticated ? <AdminLayout onLogout={handleLogout} defaultPage="users" /> : <Navigate to="/login" />}
      />

      {/* Redirect unknown */}
      <Route path="*" element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} />} />
    </Routes>

  );
}
