import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSchool } from '../context/SchoolContext';
import { 
  Megaphone, 
  Sparkles, 
  Calendar, 
  ArrowRight, 
  GraduationCap, 
  ChevronRight, 
  BookmarkCheck, 
  HeartPulse, 
  ShieldAlert, 
  PhoneCall,
  UserCheck2,
  Clock,
  MapPin,
  Trophy
} from 'lucide-react';

interface HomeDashboardProps {
  setActiveTab: (tab: string) => void;
}

export default function HomeDashboard({ setActiveTab }: HomeDashboardProps) {
  const { circulars, events, students, admissions } = useSchool();
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      title: "Aarohi AIS School",
      tagline: "Empowering Young Minds for a Bright Future.",
      description: "CBSE Curriculum with leading computer programming laboratories, self-defense, Mirror Dance Studios and healthy hygienic physical environments.",
      bgUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop"
    },
    {
      title: "Next-Gen Computer Laboratories",
      tagline: "Unlocking Creativity through Automation Logic.",
      description: "One device per child setups coordinating Python learning modules, Web scripting blocks, and robotics. Empowering future founders early.",
      bgUrl: "https://images.unsplash.com/photo-1562774053-faf01d67024f?q=80&w=1200&auto=format&fit=crop"
    },
    {
      title: "Discipline of Self Defense",
      tagline: "Martial Arts & Character Poise.",
      description: "Mandatory Karate structures supervised by registered black-belt Senseis to foster agility, high-speed evasions and deep respectful code standards.",
      bgUrl: "https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=1200&auto=format&fit=crop"
    }
  ];

  // Resolve important notices
  const importantNotice = circulars.find(c => c.important) || circulars[0];

  return (
    <div className="space-y-8 pb-12" id="home-dashboard-root">
      
      {/* 1. BRAND WELCOME CAROUSEL */}
      <div className="relative h-[420px] md:h-[460px] bg-slate-950 overflow-hidden text-left rounded-3xl border border-slate-200 shadow-md" id="hero-carousel-frame">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            <img 
              src={slides[activeSlide].bgUrl} 
              alt={slides[activeSlide].title} 
              className="w-full h-full object-cover opacity-35"
              referrerPolicy="no-referrer"
            />
            {/* Ambient gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/20" />
            <div className="absolute inset-y-0 left-0 w-full md:w-2/3 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent pointer-events-none" />

            {/* Slide textual details */}
            <div className="absolute bottom-12 left-4 md:left-12 right-4 max-w-2xl text-white space-y-4">
              <span className="text-emerald-400 bg-emerald-950/90 border border-emerald-800/40 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest inline-flex items-center gap-1.5 shadow">
                <Sparkles className="w-3.5 h-3.5 animate-spin" /> CBSE Affiliated Science Campus
              </span>
              <h1 className="text-3xl md:text-5xl font-display font-black tracking-tight leading-tight md:leading-none text-white">
                {slides[activeSlide].title}
              </h1>
              <p className="text-[#34495E] text-base md:text-lg font-bold text-slate-300">
                {slides[activeSlide].tagline}
              </p>
              <p className="text-slate-400 text-xs md:text-sm font-normal leading-relaxed">
                {slides[activeSlide].description}
              </p>

              <div className="pt-3 flex flex-wrap gap-3.5">
                <button
                  onClick={() => setActiveTab('admissions')}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs md:text-sm px-6 py-3 rounded-xl transition-all cursor-pointer shadow shadow-emerald-750/30 active:scale-98"
                >
                  Apply Online Admissions
                </button>
                <button
                  onClick={() => setActiveTab('facilities')}
                  className="bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs md:text-sm px-5 py-3 rounded-xl border border-white/10 transition-all cursor-pointer"
                >
                  Explore Campus Features
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel slide indicators dots */}
        <div className="absolute bottom-6 right-6 flex gap-2 z-15">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`w-3.5 h-1.5 rounded-full transition-all cursor-pointer ${
                activeSlide === index ? 'w-8 bg-emerald-500' : 'bg-slate-700 hover:bg-slate-600'
              }`}
              title={`Slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: IMPORTANT NOTICE BULLETINS & EVENTS (SPAN 7) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* URGENT PRIORITY NOTICE ALERTS */}
          {importantNotice && (
            <div 
              className="bg-rose-50 border border-rose-150 p-5 md:p-6 rounded-3xl flex items-start gap-4 shadow focus-within:ring-2 focus-within:ring-rose-500/25 cursor-pointer hover:bg-rose-50/90 transition-all"
              onClick={() => setActiveTab('communication')}
              id="top-urgent-announcement-panel"
            >
              <div className="bg-rose-500 text-white p-3 rounded-2xl flex items-center justify-center animate-pulse flex-shrink-0">
                <Megaphone className="w-5 h-5" />
              </div>
              <div className="text-xs md:text-sm text-left font-normal space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] uppercase font-bold text-rose-700 bg-rose-100 px-2.5 py-0.5 rounded-full leading-none tracking-widest">
                    Urgent Notice
                  </span>
                  <span className="text-[10px] font-mono text-rose-500">{importantNotice.date}</span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-base leading-snug tracking-tight">
                  {importantNotice.title}
                </h3>
                <p className="text-slate-605 mt-2 leading-relaxed text-slate-600 line-clamp-3">
                  {importantNotice.content}
                </p>
                <div className="text-rose-750 font-bold text-[11px] pt-1.5 flex items-center gap-1">
                  <span>View full administrative notice</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          )}

          {/* EVENTS BOARD */}
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display font-black text-xl text-slate-900 tracking-tight flex items-center gap-2">
                  <Calendar className="w-5.5 h-5.5 text-emerald-650" />
                  Upcoming School Events
                </h3>
                <p className="text-slate-500 text-xs mt-1">Join, review and participate in current educational cycles and cultural monsoons fests.</p>
              </div>
              <button 
                onClick={() => setActiveTab('gallery')} 
                className="text-emerald-700 hover:text-emerald-800 text-xs font-extrabold flex items-center gap-1 underline transition-all"
              >
                <span>View Gallery</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-4">
              {events.slice(0, 3).map(evt => (
                <div 
                  key={evt.id}
                  className="bg-slate-50/50 hover:bg-slate-50 border border-slate-100 rounded-2xl p-4 md:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all"
                  id={`home-event-${evt.id}`}
                >
                  <div className="flex items-start gap-4 text-xs font-normal">
                    {/* Date Block */}
                    <div className="bg-white border border-slate-150 rounded-2xl h-14 w-14 flex flex-col items-center justify-center flex-shrink-0 text-slate-650 shadow-inner">
                      <span className="block text-[8px] uppercase tracking-wider font-extrabold text-[#95A5A6]">Jul</span>
                      <span className="block text-xl font-black text-rose-500 leading-none mt-0.5">{evt.date.split('-')[2]}</span>
                    </div>

                    <div className="space-y-1">
                      <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold ${
                        evt.category === 'sports' ? 'bg-amber-100 text-amber-800' :
                        evt.category === 'cultural' ? 'bg-indigo-100 text-indigo-800' :
                        'bg-emerald-100 text-emerald-800'
                      }`}>
                        {evt.category}
                      </span>
                      <h4 className="font-extrabold text-sm text-slate-900 leading-tight tracking-tight mt-1.5">{evt.title}</h4>
                      <p className="text-slate-500 text-[11px] leading-relaxed max-w-md">{evt.description}</p>
                    </div>
                  </div>

                  <div className="space-y-1 bg-white border border-slate-100 p-2.5 rounded-xl text-[10.5px] text-slate-505 w-full md:w-auto text-left">
                    <p className="font-medium">🕒 {evt.time}</p>
                    <p className="text-slate-400">📍 {evt.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: QUICK HUBS & STATS (SPAN 4) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* QUICK LINKS HUB ACCESS CARDS */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 shadow-md space-y-4">
            <div>
              <h3 className="font-display font-black text-base text-amber-400 tracking-tight flex items-center gap-1.5">
                <BookmarkCheck className="w-5 h-5 text-amber-400" />
                Direct Navigation Hub
              </h3>
              <p className="text-slate-400 text-xs mt-0.5">Quick access shortcuts to school desks.</p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 text-xs font-semibold">
              <button
                onClick={() => setActiveTab('admissions')}
                className="w-full text-left p-3.5 bg-slate-900 hover:bg-slate-850/80 rounded-2xl border border-white/5 hover:border-emerald-500/50 group transition-all cursor-pointer flex items-center justify-between"
              >
                <div>
                  <span className="block font-bold group-hover:text-emerald-400 transition-colors">Admission Registration</span>
                  <p className="text-[10px] text-slate-500 font-normal mt-0.5">Enroll new Playgroup to Level 11 pupils</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-505 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setActiveTab('facilities')}
                className="w-full text-left p-3.5 bg-slate-900 hover:bg-slate-850/80 rounded-2xl border border-white/5 hover:border-blue-500/50 group transition-all cursor-pointer flex items-center justify-between"
              >
                <div>
                  <span className="block font-bold group-hover:text-blue-400 transition-colors">School Features List</span>
                  <p className="text-[10px] text-slate-500 font-normal mt-0.5">Smart boards, Karate, AC and Dance wings</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-505 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setActiveTab('contact')}
                className="w-full text-left p-3.5 bg-slate-900 hover:bg-slate-850/80 rounded-2xl border border-white/5 hover:border-indigo-500/50 group transition-all cursor-pointer flex items-center justify-between"
              >
                <div>
                  <span className="block font-bold group-hover:text-indigo-400 transition-colors">Campus Map & Contacts</span>
                  <p className="text-[10px] text-slate-500 font-normal mt-0.5">Find us instantly on our physical GPS grids</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-505 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* PHYSICAL ADMISSION OPEN FLYER */}
          <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 text-slate-900 text-left space-y-4 relative overflow-hidden shadow-sm">
            <div className="absolute -right-12 -bottom-12 w-28 h-28 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="space-y-1">
              <span className="text-[9.5px] uppercase tracking-widest font-extrabold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full inline-block leading-none border border-amber-250 font-sans">
                Admission 2026-27 Active
              </span>
              <h4 className="text-xl font-display font-black text-slate-900 tracking-tight leading-snug">CBSE Seats Releasing</h4>
              <p className="text-slate-600 text-xs font-normal leading-relaxed">
                Enroll completely online. Submit forms & register queries in under 2 minutes. Gain immediate access to digital classrooms.
              </p>
            </div>

            <button
              onClick={() => setActiveTab('admissions')}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs py-3 rounded-xl shadow-md active:scale-98 transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              <span>Quick Admission Request</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* CAMPUS STATS MARQUEE */}
          <div className="bg-white rounded-3xl p-5 border border-slate-205 shadow-sm space-y-4 text-left text-xs">
            <h4 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider mb-2">School Status Index:</h4>
            
            <div className="flex gap-3 items-center p-2 rounded-xl bg-slate-50">
              <div className="bg-white p-2 text-emerald-600 h-9 w-9 rounded-lg flex items-center justify-center border border-slate-100 shadow-inner flex-shrink-0">
                <HeartPulse className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <strong className="block text-slate-900">Monthly Medical Checks</strong>
                <span className="text-slate-455 block text-[10.5px]">Fortis practitioners onsite logging posturings index.</span>
              </div>
            </div>

            <div className="flex gap-3 items-center p-2 rounded-xl bg-slate-50">
              <div className="bg-white p-2 text-amber-550 h-9 w-9 rounded-lg flex items-center justify-center border border-slate-100 shadow-inner flex-shrink-0">
                <Trophy className="w-5 h-5 text-rose-500" />
              </div>
              <div>
                <strong className="block text-slate-900">Karate Defense rated A+</strong>
                <span className="text-slate-455 block text-[10.5px]">Self-defense discipline led by black belt facilitators.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
