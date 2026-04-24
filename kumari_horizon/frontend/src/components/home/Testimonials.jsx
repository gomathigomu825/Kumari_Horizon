import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Anita Sharma",
    role: "Solo Traveler",
    text: "The Kani Tribal Eco-Stay was the highlight of my trip. The authentic food and the hospitality of the locals were beyond words. Truly a verified experience.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330"
  },
  {
    name: "Michael Chen",
    role: "Nature Photographer",
    text: "Capturing the sunrise from Vivekananda Rock was a dream. This portal made booking so easy. The AI trip planner saved me hours of research.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"
  },
  {
    name: "Rohan & Priya",
    role: "Honeymoon Couple",
    text: "Safe, verified, and incredibly beautiful. The emergency SOS feature gave us peace of mind while exploring less-traveled paths.",
    image: "https://images.unsplash.com/photo-1623330188314-8f46456057c5"
  }
];

const Testimonials = () => {
  return (
    <section className="py-32 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center space-y-4 mb-20">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Testimonials</span>
          <h2 className="text-5xl font-black text-slate-800 dark:text-white">What Travelers Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass p-10 rounded-[2.5rem] relative"
            >
              <div className="absolute top-8 right-10 text-primary/10">
                <Quote size={60} />
              </div>
              
              <p className="text-slate-600 dark:text-slate-300 italic mb-8 relative z-10 leading-relaxed">
                "{item.text}"
              </p>
              
              <div className="flex items-center gap-4 pt-6 border-t border-slate-100 dark:border-slate-800">
                <img src={item.image} alt={item.name} className="w-14 h-14 rounded-2xl object-cover shadow-lg" />
                <div>
                  <h4 className="font-black text-slate-800 dark:text-white">{item.name}</h4>
                  <p className="text-xs font-bold text-primary uppercase tracking-widest">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
