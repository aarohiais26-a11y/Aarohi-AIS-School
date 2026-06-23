import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSchool } from '../context/SchoolContext';
import { 
  Megaphone, 
  Layers, 
  Calendar, 
  VolumeX, 
  AlertTriangle,
  Award,
  Scroll,
  Rss
} from 'lucide-react';

export default function CommunicationCenter() {
  const { circulars } = useSchool();
  const [activeFilter, setActiveFilter] = useState<'All' | 'General' | 'Academic' | 'Exams' | 'Sports' | 'Admission'>('All');

  const categories = ['All', 'General', 'Academic', 'Exams', 'Sports', 'Admission'];

  const filteredCirculars = activeFilter === 'All' 
    ? circulars 
    : circulars.filter(c => c.category === activeFilter);

  const getCategoryTheme = (category: string) => {
    switch(category) {
      case 'Admission': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Exams': return 'bg-rose-50 text-rose-700 border-rose-100';
      case 'Sports': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Academic': return 'bg-indigo-50 text-indigo-700 border-indigo-100';
      default: return 'bg-slate-100 text-slate-700 border-slate-205';
    }
  };

  return (
    <div className="py-10 px-4 md:px-8 max-w-7xl mx-auto" id="communication-center">
      <div className="text-center mb-10">
        <span className="text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
          Circulars & notices
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2 tracking-tight">
          AIS Official Notices Bulletin Board
        </h2>
        <p className="text-slate-600 mt-3 max-w-2xl mx-auto text-sm md:text-base">
          Read continuous notifications compiled by the school. Filters notices matching sports tournaments, board structures, exam assessments, and karate gradings.
        </p>
      </div>

      {/* FILTER TABS */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8 select-none">
        {categories.map(c => (
          <button
            key={c}
            onClick={() => setActiveFilter(c as any)}
            className={`px-4 py-2 text-xs font-bold rounded-xl border cursor-pointer transition-all ${
              activeFilter === c
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white border-transparent shadow shadow-indigo-605/10'
                : 'bg-white text-slate-650 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* CIRCULARS INDEX LIST */}
      <div className="max-w-4xl mx-auto space-y-6" id="circulars-list-container">
        <AnimatePresence mode="popLayout">
          {filteredCirculars.map((circ, index) => {
            return (
              <motion.div
                layout
                key={circ.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.3 }}
                className={`p-6 bg-white border rounded-2xl shadow-xs space-y-4 text-left relative overflow-hidden ${
                  circ.important ? 'border-l-4 border-l-rose-500 border-slate-200' : 'border-slate-150'
                }`}
                id={`notice-card-${circ.id}`}
              >
                {/* Notice header indicators */}
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold">
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-0.5 rounded-full text-[10px] uppercase tracking-widest border font-extrabold ${getCategoryTheme(circ.category)}`}>
                      {circ.category} Notice
                    </span>
                    
                    {circ.important && (
                      <span className="text-[10px] uppercase font-extrabold tracking-wider text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full flex items-center gap-1 leading-none border border-rose-100">
                        <AlertTriangle className="w-3.5 h-3.5" /> High Priority Alert
                      </span>
                    )}
                  </div>
                  
                  <span className="text-slate-400 font-mono text-[11px] flex items-center gap-1 font-medium">
                    <Calendar className="w-4 h-4 text-slate-350" />
                    Published: {circ.date}
                  </span>
                </div>

                {/* Content texts */}
                <div className="space-y-2">
                  <h3 className="font-extrabold text-slate-900 text-base md:text-lg tracking-tight leading-snug">
                    {circ.title}
                  </h3>
                  <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-normal">
                    {circ.content}
                  </p>
                </div>

                {/* Footer sign */}
                <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                  <span>Authorized Registry: Aarohi AIS Board</span>
                  <span className="text-emerald-700 block text-xs underline font-bold flex items-center gap-1 cursor-pointer">
                    <Rss className="w-3.5 h-3.5" /> Secure Live Sync Indicator
                  </span>
                </div>
              </motion.div>
            );
          })}

          {filteredCirculars.length === 0 && (
            <motion.div
              layout
              className="bg-white border border-slate-150 rounded-2xl p-12 text-center text-slate-400 space-y-2 max-w-md mx-auto"
            >
              <VolumeX className="w-10 h-10 text-slate-350 mx-auto" />
              <p className="font-bold text-slate-900 text-sm">No Bulletins Posted</p>
              <p className="text-xs">There are currently no active notices posted in Category "{activeFilter}". Check back later.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
