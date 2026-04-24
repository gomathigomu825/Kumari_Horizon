import React from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Lightbox = ({ isOpen, onClose, images, currentIndex, onIndexChange }) => {
  if (!isOpen) return null;

  const handleNext = (e) => {
    e.stopPropagation();
    onIndexChange(currentIndex === images.length - 1 ? 0 : currentIndex + 1);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    onIndexChange(currentIndex === 0 ? images.length - 1 : currentIndex - 1);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-white/10 text-white rounded-full hover:bg-white/20 transition-all z-[110]"
        >
          <X size={24} />
        </button>

        <div className="relative max-w-5xl w-full h-full flex items-center justify-center">
          <button
            onClick={handlePrev}
            className="absolute left-4 p-3 bg-white/5 text-white rounded-full hover:bg-white/15 transition-all z-[110]"
          >
            <ChevronLeft size={32} />
          </button>

          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
          />

          <button
            onClick={handleNext}
            className="absolute right-4 p-3 bg-white/5 text-white rounded-full hover:bg-white/15 transition-all z-[110]"
          >
            <ChevronRight size={32} />
          </button>

          <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-1">
            {images.map((_, idx) => (
              <div 
                key={idx}
                className={`h-1 rounded-full transition-all ${
                  currentIndex === idx ? 'w-8 bg-primary' : 'w-2 bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Lightbox;
