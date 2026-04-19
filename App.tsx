import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import AddMemoryPage from './pages/AddMemoryPage';
import PrepBriefPage from './pages/PrepBriefPage';
import MemoriesPage from './pages/MemoriesPage';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  return <>{children}</>;
};

function AppRoutes() {
  const { user } = useAuth();
  
  return (
    <Router>
      <div className="flex min-h-screen">
        <Navbar />
        <main className="flex-1 min-w-0 h-screen overflow-y-auto">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route 
              path="/" 
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/add-memory" 
              element={
                <ProtectedRoute>
                  <AddMemoryPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/prep" 
              element={
                <ProtectedRoute>
                  <PrepBriefPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/memories" 
              element={
                <ProtectedRoute>
                  <MemoriesPage />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
