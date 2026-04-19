import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { Brain, ShieldCheck, Zap, Globe } from 'lucide-react';
import { motion } from 'motion/react';

const LoginPage: React.FC = () => {
  const { user, login } = useAuth();

  if (user) return <Navigate to="/" />;

  return (
    <div className="fixed inset-0 flex items-center justify-center p-6 bg-bg-dark overflow-hidden">
      <div className="absolute inset-0 z-0">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-indigo/20 blur-[120px] rounded-full" 
        />
        <motion.div 
          animate={{ scale: [1, 1.5, 1], rotate: [0, -90, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full" 
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="glass-card p-12 text-center border-white/5 bg-bg-panel/40 shadow-2xl">
          <div className="w-20 h-20 bg-gradient-to-br from-primary-indigo to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-primary-indigo/40 ring-1 ring-white/20">
            <Brain className="text-white w-10 h-10" />
          </div>
          
          <h1 className="text-4xl font-display font-bold mb-4 tracking-tighter text-text-main">RecallAI</h1>
          <p className="text-text-muted mb-10 text-sm leading-relaxed max-w-xs mx-auto font-medium">
            The semantic bridge between your past experiences and future success.
          </p>

          <button 
            onClick={() => login()}
            className="w-full btn-primary h-14 text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-4 group"
          >
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5 bg-white rounded-full p-0.5 group-hover:scale-110 transition-transform" />
            Sign in with Intelligence
          </button>

          <div className="mt-12 flex items-center justify-center gap-6 opacity-30">
             <div className="flex items-center gap-2 grayscale">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-widest text-text-main">AES-256</span>
             </div>
             <div className="w-1.5 h-1.5 bg-white rounded-full px-0" />
             <div className="flex items-center gap-2 grayscale">
                <Brain className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-widest text-text-main">Hindsight</span>
             </div>
          </div>
        </div>

        <p className="text-center mt-8 text-[11px] font-bold text-text-muted/40 uppercase tracking-[0.3em]">
          Vector-first Memory Architecture
        </p>
      </motion.div>
    </div>
  );
};

export default LoginPage;
