import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { PlusCircle, Sparkles, History, ArrowRight, Brain, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [memories, setMemories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMemories = async () => {
      try {
        const idToken = await user?.getIdToken();
        const response = await fetch('/api/memories', {
          headers: {
            'Authorization': `Bearer ${idToken}`
          }
        });
        if (response.ok) {
          const data = await response.json();
          setMemories(data.slice(0, 5)); // Show top 5 recent
        }
      } catch (error) {
        console.error('Error fetching memories:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchMemories();
  }, [user]);

  const stats = [
    { label: 'Total Memories', value: memories.length, icon: Brain, color: 'text-primary-indigo' },
    { label: 'Recent Preps', value: '12', icon: Sparkles, color: 'text-purple-400' },
  ];

  return (
    <div className="p-8 md:p-12 max-w-7xl mx-auto pb-12">
      <header className="flex justify-between items-center mb-10">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-display font-bold mb-1 tracking-tight">Meeting Intelligence</h1>
          <p className="text-text-muted text-sm tracking-wide">Ready to prep for your next big meeting?</p>
        </motion.div>
        
        <div className="hidden sm:flex items-center gap-3 px-4 py-2 bg-bg-panel border border-border-subtle rounded-full">
          <div className="w-2 h-2 bg-accent-green rounded-full animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-wider text-text-muted">Hindsight Active</span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <Link to="/prep" className="glass-card group flex flex-col items-center justify-center text-center p-8 border-primary-indigo/20 bg-primary-indigo/5">
          <div className="w-14 h-14 bg-primary-indigo/20 rounded-xl flex items-center justify-center mb-6 border border-primary-indigo/30 group-hover:scale-110 transition-transform">
            <Sparkles className="w-7 h-7 text-primary-indigo" />
          </div>
          <h2 className="text-xl font-bold mb-2">Generate Prep Brief</h2>
          <p className="text-text-muted mb-6 text-xs leading-relaxed max-w-[200px]">Recall past insights for your upcoming meeting topics.</p>
          <button className="btn-primary w-full text-sm py-2">Start Recall Flow</button>
        </Link>

        <Link to="/add-memory" className="glass-card group flex flex-col items-center justify-center text-center p-8">
          <div className="w-14 h-14 bg-emerald-600/20 rounded-xl flex items-center justify-center mb-6 border border-emerald-600/30 group-hover:scale-110 transition-transform">
            <PlusCircle className="w-7 h-7 text-accent-green" />
          </div>
          <h2 className="text-xl font-bold mb-2">Log Memory</h2>
          <p className="text-text-muted mb-6 text-xs leading-relaxed max-w-[200px]">Add a new meeting experience to your cloud memory.</p>
          <button className="btn-secondary w-full text-sm py-2">Add Entry</button>
        </Link>

        <div className="flex flex-col gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="glass-card flex items-center gap-4 py-5 flex-1">
              <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] mb-0.5">{stat.label}</div>
                <div className="text-2xl font-bold font-display">{stat.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold flex items-center gap-3">
              <History className="w-5 h-5 text-primary-indigo" />
              Recent Memories
            </h3>
            <Link to="/memories" className="text-primary-indigo hover:text-indigo-400 text-xs font-bold uppercase tracking-widest">View All</Link>
          </div>

          <div className="space-y-3">
            {loading ? (
              [1, 2, 3].map(i => <div key={i} className="h-20 glass-card animate-pulse" />)
            ) : memories.length > 0 ? (
              memories.map((memory) => (
                <div key={memory.id} className="glass-card flex items-center justify-between py-4 group hover:bg-bg-accent/30 cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 group-hover:bg-primary-indigo/20 group-hover:border-primary-indigo/20 transition-colors">
                       <Clock className="w-5 h-5 text-text-muted group-hover:text-primary-indigo" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm mb-0.5">{memory.title}</h4>
                      <div className="flex items-center gap-3 text-[11px] text-text-muted font-medium">
                        <span>{new Date(memory.date).toLocaleDateString()}</span>
                        <span className="w-1 h-1 bg-white/10 rounded-full" />
                        <span>{memory.attendees?.split(',').length || 0} participants</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-bg-accent/40 py-1 px-3 rounded-md text-[10px] font-bold text-text-main uppercase tracking-wider border border-border-subtle">
                    {memory.context}
                  </div>
                </div>
              ))
            ) : (
              <div className="glass-card py-16 text-center border-dashed border-2 border-border-subtle bg-transparent">
                <Brain className="w-12 h-12 text-bg-accent mx-auto mb-4" />
                <p className="text-text-muted font-medium">No memories logged yet.</p>
                <Link to="/add-memory" className="text-primary-indigo text-sm mt-2 inline-block font-bold">Log your first meeting &rarr;</Link>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-purple-400" />
            AI Tips
          </h3>
          <div className="space-y-4">
            <div className="ai-brief-box">
              <p className="text-xs leading-relaxed text-text-main/90 font-medium italic">
                "RecallAI performs better when meeting notes include specific terminology used by participants. This helps in pinpointing exact past contexts."
              </p>
            </div>
            <div className="glass-card p-5 border-purple-500/10">
               <h4 className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-2">Prompt Engineer</h4>
              <p className="text-[11px] leading-relaxed text-text-muted">
                Try asking the Prep Brief about specific technical hurdles. It will sift through your Eng syncs automatically.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
