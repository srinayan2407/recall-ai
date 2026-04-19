import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Users, Target, ChevronLeft, Loader2, BookOpen, Quote, Brain, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';

const PrepBriefPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [brief, setBrief] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    topic: '',
    attendees: '',
    goals: ''
  });

  const generateBrief = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setBrief(null);

    try {
      const idToken = await user?.getIdToken();
      const response = await fetch('/api/prep/brief', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${idToken}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const data = await response.json();
        setBrief(data.brief);
      } else {
        alert('Failed to generate brief');
      }
    } catch (error) {
      console.error('Error generating brief:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 md:p-12 max-w-5xl mx-auto pb-24">
      <header className="mb-10">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-text-muted hover:text-text-main mb-4 transition-colors text-xs font-bold uppercase tracking-widest"
        >
          <ChevronLeft className="w-4 h-4" />
          Dashboard
        </button>
        <h1 className="text-3xl font-display font-bold mb-1 tracking-tight">Meeting Intelligence</h1>
        <p className="text-text-muted text-sm tracking-wide">Synthesize past memories into a fresh prep brief.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card sticky top-12 border-primary-indigo/20 shadow-primary-indigo/5 bg-primary-indigo/5"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-primary-indigo rounded-xl flex items-center justify-center shadow-lg shadow-primary-indigo/30">
                <Sparkles className="text-white w-6 h-6" />
              </div>
              <h1 className="text-xl font-bold">New Flow</h1>
            </div>

            <form onSubmit={generateBrief} className="space-y-6">
              <div className="space-y-2">
                <label className="label-caps">Agenda Topic</label>
                <input 
                  required
                  placeholder="e.g. Q4 Budget Expansion"
                  className="w-full input-field"
                  value={formData.topic}
                  onChange={(e) => setFormData({...formData, topic: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="label-caps">Stakeholders</label>
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                  <input 
                    placeholder="Who will be attending?"
                    className="w-full input-field pl-11"
                    value={formData.attendees}
                    onChange={(e) => setFormData({...formData, attendees: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="label-caps">Desired Outcome</label>
                <div className="relative">
                  <Target className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                  <input 
                    placeholder="What is your primary goal?"
                    className="w-full input-field pl-11"
                    value={formData.goals}
                    onChange={(e) => setFormData({...formData, goals: e.target.value})}
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full btn-primary h-14 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Recall Flow Engaged...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    Run Hindsight Recall
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>

        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-24 text-text-muted"
              >
                <div className="w-16 h-16 relative mb-8">
                  <motion.div 
                    animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="absolute inset-0 bg-primary-indigo rounded-full blur-2xl"
                  />
                  <Brain className="w-16 h-16 text-primary-indigo relative z-10" />
                </div>
                <p className="text-lg font-bold text-text-main animate-pulse mb-1">Scanning memories...</p>
                <p className="text-xs uppercase tracking-[0.2em] font-black opacity-50">Vector Graph Synthesis</p>
              </motion.div>
            ) : brief ? (
              <motion.div 
                key="brief"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                <div className="ai-brief-box !mt-0 min-h-[400px]">
                  <h4 className="text-[10px] font-black text-primary-indigo uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                    <Sparkles className="w-3 h-3" />
                    RecallAI Insight Brief
                  </h4>
                  <div className="prose prose-invert max-w-none prose-sm text-text-main/90 leading-relaxed">
                    <div className="markdown-body">
                      <Markdown>{brief}</Markdown>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 py-8 opacity-20">
                  <div className="h-[1px] flex-1 bg-white" />
                  <span className="text-[9px] uppercase tracking-[0.5em] font-black">End of Briefing</span>
                  <div className="h-[1px] flex-1 bg-white" />
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-32 text-center"
              >
                <div className="w-16 h-16 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-center mb-6">
                  <BookOpen className="w-8 h-8 text-bg-accent" />
                </div>
                <h3 className="text-xl font-bold text-text-muted mb-2">Awaiting Parameters</h3>
                <p className="text-text-muted/60 text-sm max-w-xs leading-relaxed">Describe the upcoming session on the left to activate semantic recall.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default PrepBriefPage;
