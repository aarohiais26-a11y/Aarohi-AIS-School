import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { schoolFacilities, Facility } from '../initialData';

export default function FacilitiesSection() {
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);

  return (
    <div className="py-10 px-4 md:px-8 max-w-7xl mx-auto" id="facilities-section">
      <div className="text-center mb-12">
        <span className="text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
          Campus Infrastructure
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2 tracking-tight">
          World-Class School Facilities
        </h2>
        <p className="text-slate-600 mt-3 max-w-2xl mx-auto text-sm md:text-base">
          At Aarohi AIS School, we provide state-of-the-art facilities designed to foster holistic development, intellectual growth, and physical excellence.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {schoolFacilities.map((facility, index) => {
          // Dynamic icon loader
          const IconComponent = (LucideIcons as any)[facility.icon] || LucideIcons.HelpCircle;
          
          return (
            <motion.div
              key={facility.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              onClick={() => setSelectedFacility(facility)}
              className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md cursor-pointer transition-all overflow-hidden flex flex-col h-full"
              id={`facility-card-${facility.id}`}
            >
              {/* Card Image Cover with dark overlay effect */}
              <div className="relative h-44 overflow-hidden bg-slate-900">
                <img
                  src={facility.bgImageUrl}
                  alt={facility.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/40 to-transparent" />
                
                {/* Floating Icon Badge */}
                <div className="absolute bottom-4 left-4 bg-emerald-600 text-white p-2.5 rounded-xl shadow-lg">
                  <IconComponent className="w-5 h-5" />
                </div>
              </div>

              {/* content text */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-semibold text-lg text-slate-900 leading-snug group-hover:text-emerald-700 transition-colors">
                    {facility.title}
                  </h3>
                  <p className="text-slate-500 text-xs mt-2 line-clamp-3 leading-relaxed">
                    {facility.description}
                  </p>
                </div>
                
                <div className="mt-4 pt-4 border-t border-slate-50 flex items-center text-xs font-semibold text-emerald-600 group-hover:text-emerald-700 transition-all">
                  <span>Explore facility details</span>
                  <LucideIcons.ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* DETAIL MODAL DRAWER */}
      <AnimatePresence>
        {selectedFacility && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Backdrop cover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFacility(null)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
              id="facility-modal-backdrop"
            />

            {/* Modal Inner Window */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden max-h-[90vh] flex flex-col z-10"
              id="facility-modal-panel"
            >
              {/* Header Cover Banner */}
              <div className="relative h-56 md:h-64 bg-slate-950 flex-shrink-0">
                <img
                  src={selectedFacility.bgImageUrl}
                  alt={selectedFacility.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                
                {/* Close Button */}
                <button
                  onClick={() => setSelectedFacility(null)}
                  className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white border border-white/10 rounded-full p-2 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <LucideIcons.X className="w-5 h-5" />
                </button>

                {/* Floating Title */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-emerald-600 text-white p-2 rounded-xl">
                      {React.createElement((LucideIcons as any)[selectedFacility.icon] || LucideIcons.HelpCircle, { className: "w-5 h-5" })}
                    </div>
                    <span className="text-emerald-400 font-bold text-xs uppercase tracking-wider">Aarohi Premium Facility</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white mt-1.5 leading-tight">
                    {selectedFacility.title}
                  </h3>
                </div>
              </div>

              {/* Scrollable content description */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-6">
                <div>
                  <h4 className="text-xs font-semibold uppercase text-slate-400 tracking-wider">Quick Overview</h4>
                  <p className="mt-1 text-slate-800 text-sm md:text-base leading-relaxed font-normal">
                    {selectedFacility.description}
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-5">
                  <h4 className="text-xs font-semibold uppercase text-slate-400 tracking-wider">Advanced Academic Highlights</h4>
                  <p className="mt-1.5 text-slate-600 text-sm md:text-base leading-relaxed">
                    {selectedFacility.longDescription}
                  </p>
                </div>

                {/* Specific features listings depending on facility */}
                <div className="bg-slate-50 rounded-2xl p-4 md:p-5 border border-slate-100">
                  <h5 className="font-semibold text-slate-900 text-xs tracking-wider uppercase mb-3">Key Structural Highlights</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs md:text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <LucideIcons.CheckCircle2 className="w-4 h-4 text-emerald-650 flex-shrink-0" />
                      <span>Dedicated experienced staff members</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <LucideIcons.CheckCircle2 className="w-4 h-4 text-emerald-650 flex-shrink-0" />
                      <span>Fully sanitized & climate controlled environments</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <LucideIcons.CheckCircle2 className="w-4 h-4 text-emerald-650 flex-shrink-0" />
                      <span>Regular modern inspection compliance logs</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <LucideIcons.CheckCircle2 className="w-4 h-4 text-emerald-650 flex-shrink-0" />
                      <span>Integrated with AIS parents alerts dashboards</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => setSelectedFacility(null)}
                    className="w-full md:w-auto px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold transition-colors cursor-pointer shadow-sm"
                  >
                    Close Panel
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
