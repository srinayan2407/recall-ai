import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { History, Search, Calendar, Users, ChevronLeft, Trash2, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const MemoriesPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [memories, setMemories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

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
          setMemories(data);
        }
      } catch (error) {
        console.error('Error fetching memories:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchMemories();
  }, [user]);

  const filteredMemories = memories.filter(m => 
    m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.notes.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.attendees?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8 md:p-12 max-w-6xl mx-auto pb-24">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-text-muted hover:text-text-main mb-4 transition-colors text-xs font-bold uppercase tracking-widest"
          >
            <ChevronLeft className="w-4 h-4" />
            Dashboard
          </button>
          <h1 className="text-3xl font-display font-bold mb-1 tracking-tight">Memory Archive</h1>
          <p className="text-text-muted text-sm tracking-wide">Historical logs within your Hindsight cluster.</p>
        </div>
        
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted/60" />
          <input 
            type="text"
            placeholder="Search clusters..."
            className="w-full input-field pl-11 h-11 text-sm pt-3 pb-3"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </header>

      <div className="space-y-4">
        {loading ? (
          [1, 2, 3, 4].map(i => <div key={i} className="h-40 glass-card animate-pulse" />)
        ) : filteredMemories.length > 0 ? (
          <AnimatePresence mode="popLayout">
            {filteredMemories.map((memory) => (
              <motion.div 
                key={memory.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-card group hover:bg-bg-accent/20 cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                       <span className="bg-primary-indigo/10 text-primary-indigo text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded border border-primary-indigo/10">
                        {memory.context}
                      </span>
                      <h3 className="text-lg font-bold group-hover:text-primary-indigo transition-colors">{memory.title}</h3>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-4 text-[11px] font-bold text-text-muted uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 opacity-60" />
                        {new Date(memory.date).toLocaleDateString(undefined, { dateStyle: 'long' })}
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 opacity-60" />
                        {memory.attendees || 'No attendees listed'}
                      </div>
                    </div>

                    <p className="text-text-muted leading-relaxed text-sm line-clamp-2 italic">
                      "{memory.notes}"
                    </p>
                  </div>

                  <div className="flex md:flex-col gap-2">
                    <button className="btn-secondary text-[10px] font-bold uppercase tracking-widest py-2 px-4 h-auto">
                      View Piece
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        ) : (
          <div className="text-center py-24 glass-card bg-transparent border-dashed border-2 border-border-subtle">
            <Search className="w-12 h-12 text-bg-accent mx-auto mb-6 opacity-30" />
            <h3 className="text-xl font-bold text-text-muted mb-2">No fragments found</h3>
            <p className="text-text-muted/60 text-sm">Your search "{searchQuery}" didn't match any memories.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MemoriesPage;
