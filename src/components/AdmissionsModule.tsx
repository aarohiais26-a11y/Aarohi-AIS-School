import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSchool } from '../context/SchoolContext';
import { 
  FileCheck, 
  Upload, 
  Search, 
  Send, 
  ShieldAlert, 
  Layers, 
  CheckCircle2, 
  Calendar, 
  X,
  FileSpreadsheet
} from 'lucide-react';

export default function AdmissionsModule() {
  const { admissions, submitAdmission } = useSchool();
  
  // Track Form state
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    parentEmail: '',
    parentPhone: '',
    classApplied: 'Playgroup',
    previousSchool: '',
    guardianOccupation: '',
    documentName: 'None'
  });

  const [documentFile, setDocumentFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [formSaved, setFormSaved] = useState(false);
  const [searchEmail, setSearchEmail] = useState('');
  const [trackerResult, setTrackerResult] = useState<any[] | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const classes = [
    'Playgroup',
    'Nursery',
    'Pre-Nursery',
    'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 
    'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11'
  ];

  // Drag and drop mechanics
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      setDocumentFile(file);
      setFormData(prev => ({ ...prev, documentName: file.name }));
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setDocumentFile(file);
      setFormData(prev => ({ ...prev, documentName: file.name }));
    }
  };

  const handleRemoveFile = () => {
    setDocumentFile(null);
    setFormData(prev => ({ ...prev, documentName: 'None' }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.parentName || !formData.parentEmail || !formData.parentPhone) return;

    submitAdmission({
      studentName: formData.studentName,
      parentName: formData.parentName,
      parentEmail: formData.parentEmail,
      parentPhone: formData.parentPhone,
      classApplied: formData.classApplied,
      previousSchool: formData.previousSchool,
      guardianOccupation: formData.guardianOccupation,
      documentName: formData.documentName
    });

    setFormSaved(true);
    setTimeout(() => {
      setFormSaved(false);
      setFormData({
        studentName: '',
        parentName: '',
        parentEmail: '',
        parentPhone: '',
        classApplied: 'Playgroup',
        previousSchool: '',
        guardianOccupation: '',
        documentName: 'None'
      });
      setDocumentFile(null);
    }, 4000);
  };

  const handleTrackStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchEmail) return;

    const matched = admissions.filter(
      a => a.parentEmail.trim().toLowerCase() === searchEmail.trim().toLowerCase()
    );
    setTrackerResult(matched);
  };

  return (
    <div className="py-10 px-4 md:px-8 max-w-7xl mx-auto" id="admissions-module">
      {/* HEADER BANNER */}
      <div className="relative rounded-3xl bg-slate-900 overflow-hidden py-16 px-6 md:px-12 text-center text-white mb-12 shadow px-4">
        <div className="absolute inset-x-0 bottom-0 top-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <span className="text-emerald-400 bg-emerald-950/80 border border-emerald-800/50 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            Admissions Open: Academic Year 2026-2027
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Nurturing Tomorrow's Leaders Today
          </h2>
          <p className="text-slate-350 text-xs md:text-sm leading-relaxed">
            Begin the registration process for your child in moments. Seamlessly attach certificates, choose target classes, and track your evaluation state securely from our parent desks.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: ADMISSION REGISTRATION FORM */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm">
          <h3 className="font-extrabold text-xl text-slate-900 tracking-tight flex items-center gap-2 mb-6">
            <span className="w-2.5 h-6 bg-emerald-600 rounded-full inline-block" />
            Online Admission Registry
          </h3>

          <AnimatePresence>
            {formSaved ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="py-12 text-center space-y-4"
                id="admission-upload-success"
              >
                <div className="mx-auto w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-slate-900 font-extrabold text-2xl tracking-tight">Application Lodged!</h4>
                <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
                  Your application for Admissions in Class has been recorded in the central server. The registry is processing review metrics.
                </p>
                <div className="pt-2 text-xs text-slate-400">
                  You can instantly track its status on the right panel using the email address you provided.
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6" id="admission-registration-form">
                <div className="space-y-5 text-sm">
                  {/* General Student details */}
                  <div className="bg-slate-50/50 rounded-2xl p-4 md:p-5 border border-slate-100 space-y-4">
                    <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5 mb-2">
                      <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                      1. Student Qualifications
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
                          Student Full Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.studentName}
                          onChange={e => setFormData(p => ({ ...p, studentName: e.target.value }))}
                          className="w-full text-xs md:text-sm bg-white border border-slate-200 focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-650 rounded-xl px-4 py-3 outline-none"
                          placeholder="e.g. Vihaan Sharma"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
                          Seeking Class Admission <span className="text-rose-500">*</span>
                        </label>
                        <select
                          value={formData.classApplied}
                          onChange={e => setFormData(p => ({ ...p, classApplied: e.target.value }))}
                          className="w-full text-xs md:text-sm bg-white border border-slate-200 focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-650 rounded-xl px-4 py-3 outline-none cursor-pointer"
                        >
                          {classes.map(cl => (
                            <option key={cl} value={cl}>{cl}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
                        Previous Attended Institute (If any)
                      </label>
                      <input
                        type="text"
                        value={formData.previousSchool}
                        onChange={e => setFormData(p => ({ ...p, previousSchool: e.target.value }))}
                        className="w-full text-xs md:text-sm bg-white border border-slate-200 focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-650 rounded-xl px-4 py-3 outline-none"
                        placeholder="e.g. Green Valley Boarding School"
                      />
                    </div>
                  </div>

                  {/* Parental details */}
                  <div className="bg-slate-50/50 rounded-2xl p-4 md:p-5 border border-slate-100 space-y-4">
                    <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5 mb-2">
                      <FileCheck className="w-4 h-4 text-emerald-600" />
                      2. Guardian Details
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
                          Parent / Guardian Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.parentName}
                          onChange={e => setFormData(p => ({ ...p, parentName: e.target.value }))}
                          className="w-full text-xs md:text-sm bg-white border border-slate-200 focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-650 rounded-xl px-4 py-3 outline-none"
                          placeholder="e.g. Amit Sharma"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
                          Guardian Occupation
                        </label>
                        <input
                          type="text"
                          value={formData.guardianOccupation}
                          onChange={e => setFormData(p => ({ ...p, guardianOccupation: e.target.value }))}
                          className="w-full text-xs md:text-sm bg-white border border-slate-200 focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-650 rounded-xl px-4 py-3 outline-none"
                          placeholder="e.g. software engineer"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
                          Primary Contact Email <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.parentEmail}
                          onChange={e => setFormData(p => ({ ...p, parentEmail: e.target.value }))}
                          className="w-full text-xs md:text-sm bg-white border border-slate-200 focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-650 rounded-xl px-4 py-3 outline-none"
                          placeholder="parent@gmail.com"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
                          Mobile Phone No <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.parentPhone}
                          onChange={e => setFormData(p => ({ ...p, parentPhone: e.target.value }))}
                          className="w-full text-xs md:text-sm bg-white border border-slate-200 focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-650 rounded-xl px-4 py-3 outline-none"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                    </div>
                  </div>

                  {/* DOCUMENT DRAG AND DROP CONTAINER */}
                  <div className="space-y-2">
                    <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider">
                      3. Upload Certificates (Birth Cert / Scanned Report Cards)
                    </label>

                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
                        isDragOver 
                          ? 'border-emerald-500 bg-emerald-50/50 scale-[0.99]' 
                          : 'border-slate-200 hover:border-emerald-400 bg-slate-50/40'
                      }`}
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileSelect}
                        className="hidden"
                        accept=".pdf,.png,.jpg,.jpeg"
                      />

                      <div className="flex flex-col items-center justify-center gap-3">
                        <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400">
                          <Upload className="w-5 h-5 text-emerald-600 animate-bounce" />
                        </div>
                        <div>
                          <p className="text-slate-800 text-sm font-semibold">
                            Drag & drop certificates or <span className="text-emerald-700 underline">browse computer</span>
                          </p>
                          <p className="text-slate-400 text-xs mt-1">
                            PDF, PNG or JPG max sizes upto 10MB.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* File Attachment Status Bar */}
                    {documentFile && (
                      <div className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-200 mt-2 text-xs">
                        <div className="flex items-center gap-2">
                          <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                          <span className="font-medium text-slate-800 line-clamp-1">{documentFile.name}</span>
                          <span className="text-slate-400">({(documentFile.size / 1024 / 1024).toFixed(2)} MB)</span>
                        </div>
                        <button
                          type="button"
                          onClick={handleRemoveFile}
                          className="hover:bg-slate-200 p-1 rounded-full text-slate-500 transition-colors"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="w-full md:w-auto px-7 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl cursor-pointer shadow flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Admission Request</span>
                  </button>
                </div>
              </form>
            )}
          </AnimatePresence>
        </div>

        {/* RIGHT COLUMN: STATUS TRACKER */}
        <div className="lg:col-span-4 bg-slate-550/5/10 bg-slate-900 border border-slate-950 text-white rounded-3xl p-6 md:p-8 shadow-lg space-y-6">
          <div>
            <h3 className="font-extrabold text-lg text-rose-300 tracking-tight flex items-center gap-2">
              <Layers className="w-5 h-5 text-rose-300" />
              Live Admission Tracker
            </h3>
            <p className="text-slate-400 text-xs mt-1 leading-relaxed">
              Parents can check processing statuses in real-time. Input your application email below.
            </p>
          </div>

          <form onSubmit={handleTrackStatus} className="space-y-3" id="admission-tracker-search-form">
            <div className="relative">
              <input
                type="email"
                required
                value={searchEmail}
                onChange={e => setSearchEmail(e.target.value)}
                className="w-full text-xs md:text-sm bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-3 outline-none text-white focus:border-rose-350"
                placeholder="parent@gmail.com"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            </div>

            <button
              type="submit"
              className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs py-3 rounded-xl transition-all cursor-pointer shadow"
            >
              Search Registration Records
            </button>
          </form>

          {/* Core Results container */}
          <div className="space-y-4 pt-3 border-t border-slate-800">
            <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Applications found:</h4>
            
            <AnimatePresence mode="wait">
              {trackerResult === null ? (
                <p className="text-slate-400 text-[11px] italic">
                  Tip: Use default "parent@gmail.com" to test live evaluation states loaded from initial state db.
                </p>
              ) : trackerResult.length === 0 ? (
                <div className="bg-slate-800/40 p-4 rounded-2xl border border-slate-700/60 text-center text-slate-400 space-y-1">
                  <ShieldAlert className="w-5 h-5 text-rose-400 mx-auto" />
                  <p className="font-semibold text-xs text-slate-200">No Records Found</p>
                  <p className="text-[10px]">Verify your entry spelling or lodge a new request inside the module.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {trackerResult.map((app, index) => (
                    <motion.div
                      key={app.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-slate-800 border border-slate-700 p-4 rounded-2xl space-y-3 text-xs"
                      id={`tracker-result-${app.id}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-[#F39C12]">{app.studentName}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold shadow ${
                          app.status === 'Approved' ? 'bg-emerald-500/25 text-emerald-400 border border-emerald-500/20' :
                          app.status === 'Document Required' ? 'bg-rose-500/25 text-rose-400 border border-rose-500/20' :
                          'bg-amber-500/25 text-amber-400 border border-amber-500/20'
                        }`}>
                          {app.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400">
                        <div>
                          <span className="block text-[9px] uppercase tracking-wider font-semibold text-slate-500">Proposed:</span>
                          <span className="text-slate-200 font-medium">{app.classApplied}</span>
                        </div>
                        <div>
                          <span className="block text-[9px] uppercase tracking-wider font-semibold text-slate-500">Lodged:</span>
                          <span className="text-slate-200 font-medium">{app.submittedAt.split('T')[0]}</span>
                        </div>
                      </div>

                      {app.inquiryNotes && (
                        <div className="bg-slate-900 border border-slate-950 p-2.5 rounded-xl">
                          <span className="block text-[8px] uppercase tracking-widest text-[#E74C3C] font-extrabold">Office Reviewer notes:</span>
                          <p className="text-slate-300 mt-1 line-clamp-3 leading-relaxed text-[10.5px]">
                            {app.inquiryNotes}
                          </p>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
