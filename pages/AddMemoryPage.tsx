import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Send, Calendar, Users, FileText, ChevronLeft, Loader2, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'motion/react';

const AddMemoryPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    date: new Date().toISOString().split('T')[0],
    attendees: '',
    context: 'internal',
    notes: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const idToken = await user?.getIdToken();
      const response = await fetch('/api/memories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${idToken}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        navigate('/');
      } else {
        alert('Failed to save memory');
      }
    } catch (error) {
      console.error('Error saving memory:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 md:p-12 max-w-4xl mx-auto pb-12">
      <header className="mb-10">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-text-muted hover:text-text-main mb-4 transition-colors text-xs font-bold uppercase tracking-widest"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Dashboard
        </button>
        <h1 className="text-3xl font-display font-bold mb-1 tracking-tight">Log Meeting Memory</h1>
        <p className="text-text-muted text-sm tracking-wide">Persist your experiences to the Hindsight cloud.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        <div className="lg:col-span-3">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8 bg-bg-panel/40"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-2">
                <label className="label-caps">Meeting Title</label>
                <input 
                  required
                  type="text"
                  placeholder="e.g. Q4 Strategy Review"
                  className="w-full input-field"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="label-caps">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted/60" />
                    <input 
                      required
                      type="date"
                      className="w-full input-field pl-11"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="label-caps">Participants</label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted/60" />
                    <input 
                      placeholder="Comma separated names"
                      className="w-full input-field pl-11"
                      value={formData.attendees}
                      onChange={(e) => setFormData({...formData, attendees: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="label-caps">Meeting Domain</label>
                <select 
                  className="w-full input-field appearance-none bg-bg-dark/80"
                  value={formData.context}
                  onChange={(e) => setFormData({...formData, context: e.target.value})}
                >
                  <option value="internal">Engineering Support</option>
                  <option value="client">Client Consultation</option>
                  <option value="vendor">External Provider</option>
                  <option value="interview">Talent Interview</option>
                  <option value="strategy">Strategy & Board</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="label-caps">Observational Notes</label>
                <textarea 
                  required
                  rows={8}
                  placeholder="What happened? What were the key takeaways? Any unspoken dynamics?"
                  className="w-full input-field resize-none py-4 leading-relaxed"
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                />
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full btn-primary h-14 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Committing to Memory...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Store in Hindsight
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>

        <div className="lg:col-span-2">
          <div className="sticky top-12 space-y-6">
            <div className="glass-card bg-bg-dark/30 border-blue-500/10">
              <h3 className="text-sm font-bold text-primary-indigo uppercase tracking-widest mb-4 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                Data Sovereignty
              </h3>
              <p className="text-xs leading-relaxed text-text-muted">
                Your notes are encrypted and used only for your personal semantic recall. RecallAI never shares your meeting data with third parties.
              </p>
            </div>

            <div className="glass-card bg-bg-dark/30 border-emerald-500/10">
              <h3 className="text-sm font-bold text-accent-green uppercase tracking-widest mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Quick Tip
              </h3>
              <p className="text-xs leading-relaxed text-text-muted">
                Be specific about names and project titles. The vector graph connects related entities automatically.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddMemoryPage;
