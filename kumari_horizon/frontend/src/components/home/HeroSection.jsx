import React from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden">
      {/* Background with Parallax effect */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/20 to-background-light dark:to-background-dark z-10" />
        <img 
          src="https://images.unsplash.com/photo-1548013146-72479768bbaa?q=80&w=2073&auto=format&fit=crop" 
          alt="Kanniyakumari Sunrise" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <span className="inline-block py-2 px-6 rounded-full glass text-primary dark:text-white font-bold text-xs uppercase tracking-[0.3em] backdrop-blur-md">
            The Official Tourism Portal
          </span>
          <h1 className="text-6xl md:text-8xl font-black text-white leading-tight tracking-tighter">
            Journey to the <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-secondary-light">End of the Earth</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-slate-100 font-medium drop-shadow-md">
            Explore verified stays, AI-powered itineraries, and authentic tribal experiences at the confluence of three mighty oceans.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-8">
            <Link to="/accommodations" className="btn-primary group">
              Explore Verified Stays <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/planner" className="glass py-3 px-8 rounded-2xl font-bold text-white hover:bg-white hover:text-slate-900 transition flex items-center gap-2">
              Plan with AI
            </Link>
          </div>
        </motion.div>

        {/* Floating Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-16 max-w-3xl mx-auto glass p-3 rounded-[2rem] sm:rounded-full shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-2"
        >
          <div className="md:col-span-5 flex items-center px-6 gap-4 py-2">
            <MapPin className="text-secondary" size={20} />
            <div className="text-left w-full">
              <p className="text-[10px] uppercase font-bold text-slate-400">Destination</p>
              <input type="text" placeholder="Where to go?" className="bg-transparent border-none focus:ring-0 p-0 text-sm font-bold w-full placeholder:text-slate-300" />
            </div>
          </div>
          
          <div className="hidden md:block col-span-1 w-px h-10 bg-slate-200 self-center mx-auto" />
          
          <div className="md:col-span-4 flex items-center px-6 gap-4 py-2 border-t md:border-t-0 border-slate-100 sm:border-transparent">
            <Calendar className="text-secondary" size={20} />
            <div className="text-left w-full">
              <p className="text-[10px] uppercase font-bold text-slate-400">Check In</p>
              <input type="date" className="bg-transparent border-none focus:ring-0 p-0 text-sm font-bold w-full" />
            </div>
          </div>
          
          <div className="md:col-span-2 flex items-center justify-end pr-2 pl-2">
            <button className="w-full h-full bg-primary hover:bg-primary-dark text-white py-4 rounded-xl sm:rounded-full transition shadow-lg shadow-primary/20 flex items-center justify-center">
              <Search size={22} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
