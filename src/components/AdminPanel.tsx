import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSchool } from '../context/SchoolContext';
import { 
  Building, 
  Layers, 
  FileCheck2, 
  Megaphone, 
  CalendarDays, 
  CheckCircle, 
  X, 
  Trash2, 
  HelpCircle,
  FileSpreadsheet,
  AlertTriangle,
  UserCheck
} from 'lucide-react';

export default function AdminPanel() {
  const { 
    currentUser, 
    admissions, 
    circulars, 
    events, 
    students,
    fees,
    updateAdmissionStatus, 
    postcircular, 
    deletecircular,
    postEvent,
    deleteEvent 
  } = useSchool();

  // Selected admission processing state
  const [selectedAdmId, setSelectedAdmId] = useState<string | null>(null);
  const [actionNotes, setActionNotes] = useState('');
  const [saveAdmSuccess, setSaveAdmSuccess] = useState(false);

  // Notice creation states
  const [notice, setNotice] = useState({
    title: '',
    content: '',
    category: 'General' as const,
    important: false
  });
  const [noticeSuccess, setNoticeSuccess] = useState(false);

  // Event creation states
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    date: '2026-07-05',
    time: '10:00 AM - 12:00 PM',
    location: 'Central Conference Hall',
    category: 'academic' as const
  });
  const [eventSuccess, setEventSuccess] = useState(false);

  const categories = ['General', 'Academic', 'Exams', 'Sports', 'Admission'];
  const eventCats = ['academic', 'sports', 'cultural', 'holiday'];

  // Global Stat computations
  const totalStudents = students.length;
  const pendingAdmissionsCount = admissions.filter(a => a.status === 'Pending').length;
  const paidFeesCount = fees.filter(f => f.status === 'Paid').length;
  const totalFeesCount = fees.length;
  const feeRatio = totalFeesCount > 0 ? Math.round((paidFeesCount / totalFeesCount) * 100) : 80;

  const handleAdmissionProcess = (id: string, status: any) => {
    updateAdmissionStatus(id, status, actionNotes);
    setSaveAdmSuccess(true);
    setTimeout(() => {
      setSaveAdmSuccess(false);
      setSelectedAdmId(null);
      setActionNotes('');
    }, 2000);
  };

  const handleNoticeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notice.title || !notice.content) return;

    postcircular({
      title: notice.title,
      content: notice.content,
      category: notice.category,
      important: notice.important
    });

    setNoticeSuccess(true);
    setTimeout(() => {
      setNoticeSuccess(false);
      setNotice({
        title: '',
        content: '',
        category: 'General',
        important: false
      });
    }, 3000);
  };

  const handleEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvent.title || !newEvent.description) return;

    postEvent({
      ...newEvent
    });

    setEventSuccess(true);
    setTimeout(() => {
      setEventSuccess(false);
      setNewEvent({
        title: '',
        description: '',
        date: '2026-07-05',
        time: '10:00 AM - 12:00 PM',
        location: 'Central Conference Hall',
        category: 'academic'
      });
    }, 3000);
  };

  return (
    <div className="py-8 px-4 md:px-8 max-w-7xl mx-auto space-y-8" id="admin-panel-root">
      
      {/* ADMIN INTRO HEADER */}
      <div className="bg-gradient-to-r from-red-950 to-slate-900 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-lg border border-slate-950">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1 my-1 text-center md:text-left">
            <span className="text-red-300 bg-red-950 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
              AIS Supreme Administrative Wing
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              School Director Desk
            </h2>
            <p className="text-slate-350 text-xs md:text-sm font-medium">Log Officer: <span className="text-rose-450 font-bold underline">Mrs. Shweta Shah</span> | Central Registrations & Core Circulars Director</p>
          </div>

          <div className="grid grid-cols-3 gap-3 md:gap-4 text-center">
            <div className="bg-white/5 border border-white/10 p-3 rounded-2xl">
              <span className="block text-[8px] uppercase font-bold tracking-wider text-slate-400">Classes Pending</span>
              <strong className="block text-xl font-bold text-rose-400 mt-0.5">{pendingAdmissionsCount}</strong>
            </div>
            <div className="bg-white/5 border border-white/10 p-3 rounded-2xl">
              <span className="block text-[8px] uppercase tracking-wider text-slate-400">Total Pupils</span>
              <strong className="block text-xl font-bold text-indigo-400 mt-0.5">{totalStudents}</strong>
            </div>
            <div className="bg-white/5 border border-white/10 p-3 rounded-2xl">
              <span className="block text-[8px] uppercase tracking-wider text-slate-400">Fees Settle ratio</span>
              <strong className="block text-xl font-bold text-emerald-400 mt-0.5">{feeRatio}%</strong>
            </div>
          </div>
        </div>
      </div>

      {/* THREE ACTION PANEL BLOCKS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COMPONENT: PENDING ADMISSIONS APPLICATIONS (SPAN 7) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-105 shadow-sm space-y-5">
            <div>
              <h3 className="font-extrabold text-lg text-slate-900 tracking-tight flex items-center gap-2">
                <FileCheck2 className="w-5 h-5 text-rose-650" />
                Admission Registrar Evaluation Desk
              </h3>
              <p className="text-slate-500 text-xs mt-1">Accept registrations, ask for missing materials, or reject candidate folders.</p>
            </div>

            <div className="space-y-4">
              {admissions.map(app => {
                return (
                  <div 
                    key={app.id}
                    className="border border-slate-100 p-4 rounded-2xl bg-slate-50/50 space-y-3.5 text-xs text-left hover:shadow-subtle transition-all"
                    id={`admin-admission-eval-${app.id}`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="space-y-0.5">
                        <strong className="text-slate-900 text-sm font-extrabold block leading-tight">{app.studentName}</strong>
                        <span className="text-slate-450 block font-normal">Parent: {app.parentName} ({app.parentPhone})</span>
                      </div>

                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold shadow ${
                        app.status === 'Approved' ? 'bg-emerald-50 text-emerald-705 border border-emerald-100' :
                        app.status === 'Document Required' ? 'bg-indigo-50 text-indigo-705 border border-indigo-100' :
                        app.status === 'Pending' ? 'bg-amber-50 text-amber-705 border border-amber-100' :
                        'bg-rose-50 text-rose-705 border border-rose-100'
                      }`}>
                        {app.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[10.5px] text-slate-400 border-t border-b border-dashed border-slate-150 py-2">
                      <div>
                        <span className="text-[8px] uppercase tracking-wider text-slate-400 font-semibold">Seeking Class:</span>
                        <strong className="text-slate-750 font-bold block">{app.classApplied}</strong>
                      </div>
                      <div>
                        <span className="text-[8px] uppercase tracking-wider text-slate-400 font-semibold">Uploaded File:</span>
                        <strong className="text-slate-750 block truncate">📄 {app.documentName || 'None'}</strong>
                      </div>
                    </div>

                    {app.inquiryNotes && (
                      <div className="bg-slate-100 p-2.5 rounded-xl border border-slate-205/40 text-[10.5px]">
                        <span className="font-bold text-slate-500 uppercase tracking-widest text-[8px] block">Director Remarks:</span>
                        <p className="text-slate-650 leading-relaxed italic mt-0.5">"{app.inquiryNotes}"</p>
                      </div>
                    )}

                    <div className="flex justify-end pt-1">
                      <button
                        onClick={() => setSelectedAdmId(app.id)}
                        className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-[10.5px] px-3.5 py-1.5 rounded-xl cursor-pointer shadow-xs inline-flex items-center gap-1.5"
                      >
                        <UserCheck className="w-3.5 h-3.5" />
                        Evaluate Form
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: CIRCULARS BULLETIN MANAGER & EVENTS CREATOR (SPAN 5) */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* CIRCULAR BULLETIN POSTER FORM */}
          <div className="bg-white rounded-3xl p-6 border border-slate-105 shadow-sm space-y-5">
            <div>
              <h3 className="font-extrabold text-sm uppercase text-slate-900 tracking-wider">Publish Circular Bulletins</h3>
              <p className="text-slate-500 text-[11px] mt-0.5">Publish general school notices, holiday schedules or board structures directly on the homepage feed.</p>
            </div>

            <form onSubmit={handleNoticeSubmit} className="space-y-3.5 text-xs text-left" id="bulletin-notice-creator-form">
              <div>
                <label className="block text-slate-500 font-bold uppercase text-[8.5px] tracking-wider mb-1">Notice Category</label>
                <select
                  value={notice.category}
                  onChange={e => setNotice(p => ({ ...p, category: e.target.value as any }))}
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white outline-none rounded-xl px-3 py-2.5 cursor-pointer font-medium text-slate-800"
                >
                  {categories.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-505 font-bold uppercase text-[8.5px] tracking-wider mb-1">Bulletin Title</label>
                <input
                  type="text"
                  required
                  value={notice.title}
                  onChange={e => setNotice(p => ({ ...p, title: e.target.value }))}
                  placeholder="e.g. CBSE Term 2 Written Portfolios schedules"
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white outline-none rounded-xl px-3.5 py-2.5 text-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-505 font-bold uppercase text-[8.5px] tracking-wider mb-1">Notice Content</label>
                <textarea
                  rows={3}
                  required
                  value={notice.content}
                  onChange={e => setNotice(p => ({ ...p, content: e.target.value }))}
                  placeholder="Publish complete regulatory instructions or detailed agenda parameters..."
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white outline-none rounded-xl p-3 resize-none text-slate-800 text-xs"
                />
              </div>

              <div className="flex items-center gap-2 py-0.5">
                <input
                  type="checkbox"
                  id="notice-important"
                  checked={notice.important}
                  onChange={e => setNotice(p => ({ ...p, important: e.target.checked }))}
                  className="w-4 h-4 text-rose-600 border-slate-300 rounded focus:ring-rose-500"
                />
                <label htmlFor="notice-important" className="text-rose-700 font-bold text-[10px] uppercase tracking-wider select-none cursor-pointer flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> Mark High Priority Announcement
                </label>
              </div>

              {noticeSuccess ? (
                <span className="text-emerald-700 font-bold text-xs flex items-center justify-center gap-1 py-1.5 bg-emerald-50 rounded-xl">
                  <CheckCircle className="w-4 h-4" /> Circular Bulletin live on landing boards!
                </span>
              ) : (
                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-2.5 rounded-xl shadow cursor-pointer text-center flex items-center justify-center gap-1.5"
                >
                  <Megaphone className="w-4 h-4" />
                  <span>Publish Notice</span>
                </button>
              )}
            </form>

            {/* List Active circulars with delete triggers */}
            <div className="border-t border-slate-100 pt-4 space-y-2">
              <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Active Bulletins:</h4>
              <div className="max-h-56 overflow-y-auto space-y-2 divide-y divide-slate-50 text-xs text-left">
                {circulars.map(circ => (
                  <div key={circ.id} className="pt-2 flex items-start justify-between gap-3 bg-slate-50/20 p-2 rounded-xl">
                    <div className="space-y-0.5 flex-1">
                      <span className="block font-bold text-slate-905 leading-tight">{circ.title}</span>
                      <span className="text-slate-400 text-[9px]">{circ.category} | {circ.date}</span>
                    </div>
                    <button
                      onClick={() => deletecircular(circ.id)}
                      className="text-slate-400 hover:text-rose-600 p-1 rounded-lg transition-colors cursor-pointer flex-shrink-0"
                      title="Remove Bulletin"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SCHOOL EVENT SCHEDULER FORM */}
          <div className="bg-white rounded-3xl p-6 border border-slate-105 shadow-sm space-y-5">
            <div>
              <h3 className="font-extrabold text-sm uppercase text-slate-900 tracking-wider">Schedule Upcoming Events</h3>
              <p className="text-slate-500 text-[11px] mt-0.5">Post sports matches, cultural Monsoons fests or medical checkups schedules.</p>
            </div>

            <form onSubmit={handleEventSubmit} className="space-y-3 text-xs text-left" id="school-event-creator-form">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-500 font-bold uppercase text-[8.5px] tracking-wider mb-1">Event Category</label>
                  <select
                    value={newEvent.category}
                    onChange={e => setNewEvent(p => ({ ...p, category: e.target.value as any }))}
                    className="w-full bg-slate-50 border border-slate-205 rounded-xl px-2 py-2 cursor-pointer text-slate-805"
                  >
                    {eventCats.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-500 font-bold uppercase text-[8.5px] tracking-wider mb-1">Date</label>
                  <input
                    type="date"
                    required
                    value={newEvent.date}
                    onChange={e => setNewEvent(p => ({ ...p, date: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-205 rounded-xl px-2 py-2 text-slate-805 font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-505 font-bold uppercase text-[8.5px] tracking-wider mb-1">Event Title</label>
                <input
                  type="text"
                  required
                  value={newEvent.title}
                  onChange={e => setNewEvent(p => ({ ...p, title: e.target.value }))}
                  placeholder="e.g. Fortis Dental Medical checkup"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-805"
                />
              </div>

              <div>
                <label className="block text-slate-505 font-bold uppercase text-[8.5px] tracking-wider mb-1">Brief Description</label>
                <textarea
                  rows={2}
                  required
                  value={newEvent.description}
                  onChange={e => setNewEvent(p => ({ ...p, description: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-805"
                />
              </div>

              {eventSuccess ? (
                <span className="text-emerald-700 font-bold text-xs flex items-center justify-center gap-1 py-1 bg-emerald-50 rounded-xl">
                  <CheckCircle className="w-3.5 h-3.5" /> Event Registered!
                </span>
              ) : (
                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 rounded-xl h-9 cursor-pointer text-center flex items-center justify-center gap-1 text-xs"
                >
                  <CalendarDays className="w-4 h-4 text-rose-450" />
                  <span>Register Event</span>
                </button>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* DETAILED ADMISSIONS EVALUATOR MODAL */}
      <AnimatePresence>
        {selectedAdmId && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAdmId(null)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
              id="admin-evaluator-modal-backdrop"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl max-w-md w-full relative z-10 space-y-6 text-xs md:text-sm"
              id="admin-evaluator-modal-panel"
            >
              <button
                onClick={() => setSelectedAdmId(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-650"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center">
                <h4 className="font-extrabold text-xl text-slate-900">Evaluate Applicant</h4>
                <p className="text-slate-500 text-xs mt-1">Specify review logs and assign operational status.</p>
              </div>

              <div>
                <label className="block text-slate-705 font-bold uppercase text-[9px] tracking-wider mb-2">Director's Decision Notes</label>
                <textarea
                  rows={4}
                  required
                  value={actionNotes}
                  onChange={e => setActionNotes(e.target.value)}
                  placeholder="Input precise feedback (e.g. 'Scanned birth certificate looks pristine. Approved.' or 'CBSE Migration character cert required. Intimation sent.')"
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white outline-none rounded-xl p-3 resize-none text-xs text-slate-800"
                />
              </div>

              {saveAdmSuccess ? (
                <span className="text-emerald-700 font-bold text-xs flex items-center justify-center gap-1 bg-emerald-50 py-2 rounded-xl">
                  <CheckCircle className="w-4 h-4 animate-bounce" /> Decision logged onto database context!
                </span>
              ) : (
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2 text-center text-xs">
                    <button
                      onClick={() => handleAdmissionProcess(selectedAdmId, 'Approved')}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl cursor-pointer"
                    >
                      Approve Admission
                    </button>
                    <button
                      onClick={() => handleAdmissionProcess(selectedAdmId, 'Document Required')}
                      className="bg-indigo-605 bg-indigo-600 text-white hover:bg-indigo-705 rounded-xl py-2.5 font-bold cursor-pointer"
                    >
                      Request Papers
                    </button>
                  </div>
                  <button
                    onClick={() => handleAdmissionProcess(selectedAdmId, 'Rejected')}
                    className="w-full bg-rose-50 text-rose-700 hover:bg-rose-100 py-2 rounded-xl font-bold transition-all text-xs cursor-pointer text-center"
                  >
                    Reject Admission folder
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
