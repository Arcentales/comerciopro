import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import POS from './pages/POS';
import Reports from './pages/Reports';
import Login from './pages/Login';

function App() {
  const [role, setRole] = useState(localStorage.getItem('userRole'));

  // Redirect to login if no role is set
  const ProtectedRoute = ({ children, adminOnly = false }) => {
    if (!role) return <Navigate to="/login" />;
    if (adminOnly && role !== 'admin') return <Navigate to="/" />;
    return <Layout role={role} setRole={setRole}>{children}</Layout>;
  };

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login setRole={setRole} />} />
        
        <Route path="/" element={
          <ProtectedRoute>
            <Dashboard role={role} />
          </ProtectedRoute>
        } />
        
        <Route path="/inventory" element={
          <ProtectedRoute>
            <Inventory role={role} />
          </ProtectedRoute>
        } />
        
        <Route path="/pos" element={
          <ProtectedRoute>
            <POS role={role} />
          </ProtectedRoute>
        } />
        
        <Route path="/reports" element={
          <ProtectedRoute adminOnly={true}>
            <Reports role={role} />
          </ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
