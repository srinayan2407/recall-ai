import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Brain, LayoutDashboard, PlusCircle, Sparkles, History, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/add-memory', icon: PlusCircle, label: 'Memory Bank' },
    { path: '/prep', icon: Sparkles, label: 'Meeting Prep' },
    { path: '/memories', icon: History, label: 'Briefings' },
  ];

  return (
    <aside className="w-64 bg-bg-dark/95 border-r border-border-subtle h-screen sticky top-0 flex flex-col p-6 overflow-y-auto">
      <Link to="/" className="flex items-center gap-3 mb-10 group">
        <div className="w-10 h-10 bg-gradient-to-br from-primary-indigo to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-primary-indigo/20">
          <Brain className="text-white w-6 h-6" />
        </div>
        <span className="font-display font-bold text-xl tracking-tight text-text-main">RecallAI</span>
      </Link>

      <div className="flex-1 flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`sidebar-item ${isActive ? 'active' : ''}`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>

      <div className="mt-auto pt-6 border-t border-border-subtle">
        <div className="flex items-center gap-3 p-2 mb-4">
          <img 
            src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`} 
            alt="Profile" 
            className="w-10 h-10 rounded-full border border-border-subtle"
            referrerPolicy="no-referrer"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold truncate">{user.displayName}</p>
            <p className="text-[10px] text-text-muted truncate uppercase tracking-widest font-bold">Standard Account</p>
          </div>
        </div>
        <button 
          onClick={() => logout()}
          className="sidebar-item w-full text-text-muted hover:text-red-400"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Navbar;
