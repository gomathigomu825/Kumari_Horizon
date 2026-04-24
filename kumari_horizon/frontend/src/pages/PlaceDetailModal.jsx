import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Ticket, Calendar, Lightbulb, Info, Camera, Sparkles } from 'lucide-react';
import Modal from '../components/common/Modal';
import ImageGallery from '../components/common/ImageGallery';
import DirectionsButton from '../components/places/DirectionsButton';
import FavoriteButton from '../components/places/FavoriteButton';
import ReviewSection from '../components/places/ReviewSection';

const PlaceDetailModal = ({ place, isOpen, onClose }) => {
  if (!place) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="">
      <div className="-mt-8 -mx-8">
        <ImageGallery images={place.images || [place.imageUrl]} alt={place.name} />

        <div className="p-8 pt-6 space-y-10">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-start gap-6 border-b border-slate-100 dark:border-slate-800 pb-8">
            <div className="space-y-3">
              <span className="px-4 py-1.5 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-primary/20 inline-block">
                {place.category}
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-slate-800 dark:text-white leading-none tracking-tight">
                {place.name}
              </h2>
              <div className="flex items-center gap-2 text-slate-400 font-bold text-sm uppercase tracking-tight">
                <Sparkles size={16} className="text-secondary" />
                <span>{place.distance} • Discover Kanyakumari</span>
              </div>
            </div>

            <div className="flex gap-3 w-full md:w-auto">
              <DirectionsButton 
                lat={place.location?.lat} 
                lng={place.location?.lng} 
                placeName={place.name} 
              />
              <FavoriteButton place={place} className="h-[52px] w-[52px] flex items-center justify-center p-0" />
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-8">
              <section className="space-y-4">
                <h4 className="flex items-center gap-2 text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest border-l-4 border-primary pl-4">
                  <Info size={16} className="text-primary" /> Story & History
                </h4>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-medium">
                  {place.description}
                </p>
              </section>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-3xl group hover:bg-white dark:hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-700">
                  <Clock size={20} className="text-accent mb-3" />
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Timings</p>
                  <p className="text-xs font-black text-slate-700 dark:text-slate-200 mt-1 uppercase leading-tight">
                    {place.openingHours || 'Sunrise - Sunset'}
                  </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-3xl group hover:bg-white dark:hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-700">
                  <Ticket size={20} className="text-secondary mb-3" />
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Entry Passes</p>
                  <p className="text-xs font-black text-slate-700 dark:text-slate-200 mt-1 uppercase leading-tight">
                    {place.ticketPrice || 'Free Entry'}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <section className="space-y-4">
                <h4 className="flex items-center gap-2 text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest border-l-4 border-yellow-500 pl-4">
                  <Camera size={16} className="text-yellow-500" /> Photographer's Tip
                </h4>
                <div className="p-5 bg-yellow-50/50 dark:bg-yellow-900/10 rounded-3xl border border-yellow-100 dark:border-yellow-900/20">
                  <p className="text-xs font-bold text-yellow-800 dark:text-yellow-500 italic leading-relaxed">
                    "{place.photoTip || "Golden hour light provides the best contrast for the stone textures here."}"
                  </p>
                  <p className="text-[9px] font-black uppercase tracking-widest text-yellow-600 mt-3 flex items-center gap-1">
                    <Sparkles size={10} /> Credit: {place.photographer || 'Local Artist'}
                  </p>
                </div>
              </section>

              <section className="space-y-4">
                <h4 className="flex items-center gap-2 text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest border-l-4 border-secondary pl-4">
                  <Lightbulb size={16} className="text-secondary" /> Plan Your Visit
                </h4>
                <div className="flex items-center gap-3 bg-secondary/5 p-4 rounded-2xl mb-2">
                  <Calendar size={18} className="text-secondary" />
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Best Season</p>
                    <p className="text-xs font-bold text-slate-700 dark:text-white mt-1">{place.bestTimeToVisit || 'October to March'}</p>
                  </div>
                </div>
                <ul className="space-y-3 pl-4">
                  {(place.tips || ["Carry drinking water", "Comfortable walking shoes recommended"]).map((tip, idx) => (
                    <li key={idx} className="flex gap-3 text-xs font-medium text-slate-500 leading-snug">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 shrink-0" /> {tip}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          {/* Social Proof Section (Reviews) */}
          <ReviewSection placeId={place.id} />
        </div>
      </div>
    </Modal>
  );
};

export default PlaceDetailModal;
