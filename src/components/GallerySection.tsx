import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { galleryPhotos } from '../initialData';
import { Camera, Layers, Flame, BookOpen, Music, Maximize2 } from 'lucide-react';

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [zoomedPhoto, setZoomedPhoto] = useState<typeof galleryPhotos[0] | null>(null);

  const categories = ['All', 'Campus', 'Classroom', 'Sports', 'Cultural'];

  const getCategoryIcon = (category: string) => {
    switch(category) {
      case 'All': return <Layers className="w-4 h-4" />;
      case 'Campus': return <Camera className="w-4 h-4" />;
      case 'Classroom': return <BookOpen className="w-4 h-4" />;
      case 'Sports': return <Flame className="w-4 h-4" />;
      case 'Cultural': return <Music className="w-4 h-4" />;
      default: return <Camera className="w-4 h-4" />;
    }
  };

  const filteredPhotos = activeTab === 'All' 
    ? galleryPhotos 
    : galleryPhotos.filter(p => p.category === activeTab);

  return (
    <div className="py-10 px-4 md:px-8 max-w-7xl mx-auto" id="gallery-section">
      <div className="text-center mb-10">
        <span className="text-blue-700 bg-blue-50 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
          Visual Memories
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2 tracking-tight">
          Campus Life & Events Gallery
        </h2>
        <p className="text-slate-600 mt-3 max-w-2xl mx-auto text-sm md:text-base">
          A vibrant visual record of key sports championships, academic coding events, deep self-defense seminars, and annual classical dance workshops.
        </p>
      </div>

      {/* FILTER BUTTONS ROW */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-full border transition-all cursor-pointer ${
              activeTab === cat
                ? 'bg-primary-dark hover:bg-primary-dark/95 text-white border-transparent shadow shadow-indigo-600/10'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {getCategoryIcon(cat)}
            <span>{cat}</span>
          </button>
        ))}
      </div>

      {/* BENTO GRID */}
      <motion.div 
        layout 
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        id="gallery-grid-container"
      >
        <AnimatePresence mode="popLayout">
          {filteredPhotos.map((photo, index) => (
            <motion.div
              layout
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              whileHover={{ y: -4 }}
              onClick={() => setZoomedPhoto(photo)}
              className="group relative h-64 rounded-2xl overflow-hidden shadow-sm hover:shadow-md cursor-pointer bg-slate-900"
              id={`gallery-item-${photo.id}`}
            >
              <img
                src={photo.imageUrl}
                alt={photo.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Blur Overlay Gradients */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/15 to-transparent" />
              
              {/* Hover Zoom Plus Icon */}
              <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-md text-white px-2.5 py-2.5 rounded-xl border border-white/10 opacity-0 group-hover:opacity-100 transition-all scale-95 group-hover:scale-100 duration-250">
                <Maximize2 className="w-3.5 h-3.5" />
              </div>

              {/* Text caption labels */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] uppercase font-bold tracking-widest bg-emerald-600/90 hover:bg-emerald-600 text-white px-2.5 py-0.5 rounded-full inline-block mb-1.5 shadow">
                  {photo.category}
                </span>
                <h3 className="font-bold text-sm leading-snug tracking-tight">
                  {photo.title}
                </h3>
                <p className="text-white/80 text-[11px] font-normal line-clamp-1 mt-1">
                  {photo.description}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* FULLSCREEN PREVIEW PANEL */}
      <AnimatePresence>
        {zoomedPhoto && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Backdrop cover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setZoomedPhoto(null)}
              className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm"
              id="gallery-fullscreen-backdrop"
            />

            {/* Panel container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-4xl w-full bg-slate-950 rounded-2xl overflow-hidden z-10 border border-slate-900 shadow-2xl"
              id="gallery-fullscreen-panel"
            >
              <div className="relative max-h-[75vh] bg-slate-900 flex items-center justify-center">
                <img
                  src={zoomedPhoto.imageUrl}
                  alt={zoomedPhoto.title}
                  className="max-h-[75vh] w-full object-contain"
                  referrerPolicy="no-referrer"
                />
                
                {/* Close trigger button */}
                <button
                  onClick={() => setZoomedPhoto(null)}
                  className="absolute top-4 right-4 bg-black/60 hover:bg-black/90 border border-white/10 text-white rounded-full p-2.5 transition-colors cursor-pointer"
                  aria-label="Close photo reader"
                >
                  <Layers className="w-5 h-5 rotate-45" />
                </button>
              </div>

              {/* Description Panel Footer */}
              <div className="p-5 bg-slate-900 text-white border-t border-slate-950 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <span className="text-xs bg-emerald-600 uppercase font-bold tracking-widest px-3 py-1 rounded-full text-white">
                    {zoomedPhoto.category}
                  </span>
                  <h4 className="text-lg font-bold tracking-tight mt-2">{zoomedPhoto.title}</h4>
                  <p className="text-slate-400 text-xs mt-1.5">{zoomedPhoto.description}</p>
                </div>
                <button
                  onClick={() => setZoomedPhoto(null)}
                  className="px-5 py-2.5 bg-white hover:bg-slate-100 text-slate-950 rounded-xl font-semibold text-xs cursor-pointer text-center flex items-center justify-center"
                >
                  Exit Preview
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
