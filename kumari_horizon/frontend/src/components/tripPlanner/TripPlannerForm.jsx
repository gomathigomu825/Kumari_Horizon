import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Wallet, Compass, Sparkles, Wand2 } from 'lucide-react';

const TripPlannerForm = ({ onGenerate, loading }) => {
  const [formData, setFormData] = useState({
    duration: 3,
    budget: 15000,
    interests: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Calendar size={14} className="text-primary" /> Trip Duration (Days)
          </label>
          <div className="flex gap-2">
            {[1, 2, 3, 5, 7].map(d => (
              <button
                key={d}
                type="button"
                onClick={() => setFormData({ ...formData, duration: d })}
                className={`flex-1 py-4 rounded-2xl font-black text-sm uppercase tracking-tighter transition-all ${
                  formData.duration === d 
                    ? 'bg-primary text-white shadow-xl shadow-primary/20' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Wallet size={14} className="text-secondary" /> Budget Range (INR)
          </label>
          <input 
            type="range" 
            min="5000" 
            max="100000" 
            step="5000"
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: parseInt(e.target.value) })}
            className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-secondary"
          />
          <div className="flex justify-between items-center bg-secondary/5 border border-secondary/10 p-3 rounded-xl">
             <span className="text-[10px] font-bold text-slate-400 uppercase">Min: ₹5k</span>
             <span className="text-sm font-black text-secondary tracking-tighter uppercase">Selected: ₹{formData.budget}</span>
             <span className="text-[10px] font-bold text-slate-400 uppercase">Max: ₹100k</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <Compass size={14} className="text-primary" /> What interests you most?
        </label>
        <textarea 
          placeholder="e.g., Sunrise views, Kani tribal food, photography, beach walks, temples..."
          className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-[2rem] p-6 font-bold text-sm focus:ring-2 focus:ring-primary/20 transition-all min-h-[120px] resize-none"
          value={formData.interests}
          onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
        />
      </div>

      <button 
        type="submit" 
        disabled={loading}
        className={`w-full py-6 rounded-[2rem] font-black uppercase tracking-tighter text-2xl transition-all flex items-center justify-center gap-2 shadow-2xl relative overflow-hidden group ${
          loading ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-primary text-white shadow-primary/20 hover:bg-primary-dark'
        }`}
      >
        <span className="relative z-10 flex items-center gap-2">
          {loading ? 'Crafting Itinerary...' : 'Generate AI Plan'} 
          {!loading && <Wand2 size={24} className="group-hover:rotate-45 transition-transform" />}
        </span>
        <AnimatePresence>
          {loading && (
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary opacity-50"
              animate={{ x: ['100%', '-100%'] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            />
          )}
        </AnimatePresence>
      </button>

      <div className="flex items-center gap-2 justify-center text-[10px] font-bold text-slate-400 uppercase tracking-widest py-4 border-t border-slate-100 dark:border-slate-800/50">
        <Sparkles size={14} className="text-accent" />
        AI Engine: Verified Local Knowledge Mode
      </div>
    </form>
  );
};

export default TripPlannerForm;
