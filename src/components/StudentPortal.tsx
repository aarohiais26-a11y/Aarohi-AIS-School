import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSchool } from '../context/SchoolContext';
import { 
  User, 
  Calendar, 
  BookOpen, 
  FileCheck2, 
  FileClock, 
  GraduationCap, 
  Info, 
  Sparkles, 
  Upload, 
  X,
  FileSpreadsheet,
  Clock,
  Award
} from 'lucide-react';

export default function StudentPortal() {
  const { currentUser, students, timetable, homework, grades, attendance, submitHomeworkFile } = useSchool();
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [submittedHw, setSubmittedHw] = useState<string | null>(null);
  const [attachedFiles, setAttachedFiles] = useState<{ [key: string]: string }>({});

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  // Resolve active student profile
  const studentProfile = students.find(s => s.id === (currentUser?.studentId || 'std_1')) || students[0];

  // Resolve academic timetable
  const activeTimetable = timetable.filter(p => p.day === selectedDay);

  // Resolve homework assignments matching class name
  const activeHomework = homework.filter(h => h.className === studentProfile.className);

  // Resolve grades continuous comprehensive assessment
  const activeGrades = grades.filter(g => g.studentId === studentProfile.id);

  // Resolve attendance indices
  const studentAttendance = attendance.filter(a => a.studentId === studentProfile.id);
  const presentCount = studentAttendance.filter(a => a.status === 'Present').length;
  const leaveCount = studentAttendance.filter(a => a.status === 'Leave').length;
  const attendanceRate = studentAttendance.length > 0 
    ? Math.round(((presentCount + leaveCount * 0.5) / studentAttendance.length) * 100) 
    : 95; // default fallback

  const handleSimulatedSubmit = (hwId: string) => {
    const fileName = attachedFiles[hwId];
    if (!fileName) return;

    submitHomeworkFile(hwId, studentProfile.id, studentProfile.name, fileName);
    setSubmittedHw(hwId);
    
    setTimeout(() => {
      setSubmittedHw(null);
      // Clean file field
      setAttachedFiles(prev => {
        const copy = { ...prev };
        delete copy[hwId];
        return copy;
      });
    }, 4000);
  };

  const handleFileChange = (hwId: string, event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      setAttachedFiles(prev => ({
        ...prev,
        [hwId]: file.name
      }));
    }
  };

  return (
    <div className="py-8 px-4 md:px-8 max-w-7xl mx-auto space-y-8" id="student-portal-root">
      {/* PROFILE WIDGET */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-850 to-slate-900 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-lg border border-slate-950 flex flex-col md:flex-row gap-6 items-center md:items-start justify-between">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        
        {/* Core details */}
        <div className="relative z-10 flex flex-col md:flex-row gap-5 items-center md:items-start text-center md:text-left">
          {/* Avatar frame */}
          <div className="w-24 h-24 bg-white/10 rounded-2xl border-2 border-indigo-400 overflow-hidden flex-shrink-0 flex items-center justify-center">
            <img 
              src="https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&w=200&auto=format&fit=crop" 
              alt={studentProfile.name} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="space-y-1.5">
            <span className="text-indigo-300 bg-indigo-950 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border border-indigo-850">
              Honors Student Profile
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">{studentProfile.name}</h2>
            <p className="text-slate-300 text-xs md:text-sm font-medium">
              Roll No: <span className="font-mono text-white font-bold">{studentProfile.rollNo}</span> | Class: <span className="text-emerald-400 font-bold">{studentProfile.className} ({studentProfile.section})</span>
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 justify-center md:justify-start text-xs text-slate-400 font-normal pt-1">
              <span>Adm No: <strong className="text-slate-200">{studentProfile.admissionNo}</strong></span>
              <span>Blood Group: <strong className="text-slate-200">{studentProfile.bloodGroup}</strong></span>
              <span>DOB: <strong className="text-slate-200">{studentProfile.dob}</strong></span>
            </div>
          </div>
        </div>

        {/* Quick stat chips */}
        <div className="relative z-10 flex gap-4 w-full md:w-auto">
          <div className="bg-white/5 border border-white/10 p-4 rounded-2xl text-center flex-1 md:flex-initial md:w-28 shadow-inner">
            <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-400">Total Attendance</span>
            <span className="block text-2xl md:text-3xl font-extrabold text-emerald-400 mt-1">{attendanceRate}%</span>
            <span className="block text-[8px] text-slate-400 font-medium">Monthly logs</span>
          </div>
          <div className="bg-white/5 border border-white/10 p-4 rounded-2xl text-center flex-1 md:flex-initial md:w-28 shadow-inner">
            <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-400">Term Grade</span>
            <span className="block text-2xl md:text-3xl font-extrabold text-indigo-400 mt-1">A+</span>
            <span className="block text-[8px] text-slate-400 font-semibold">Continuous evaluation</span>
          </div>
        </div>
      </div>

      {/* TWO COLUMN INTERACTIVE BODY */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: TIMETABLE & PROGRESS REPORTS (SPAN 8) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* TIMETABLE WRAPPER */}
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-extrabold text-lg text-slate-900 tracking-tight flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-indigo-600" />
                  Your Active Class Timetable
                </h3>
                <p className="text-slate-500 text-xs mt-1">Grouped by days. Monday to Friday academic structures.</p>
              </div>
              
              {/* Day switch tabs */}
              <div className="flex flex-wrap gap-1 bg-slate-50 p-1.5 rounded-xl border border-slate-105">
                {days.map(d => (
                  <button
                    key={d}
                    onClick={() => setSelectedDay(d)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                      selectedDay === d
                        ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-600/10'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {d.slice(0, 3)}
                  </button>
                ))}
              </div>
            </div>

            {/* List periods */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeTimetable.map(period => (
                <div 
                  key={period.period}
                  className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex items-start gap-3.5 hover:shadow-subtle transition-all"
                >
                  <div className="bg-white border border-slate-100 px-3.5 py-2.5 rounded-xl text-center shadow-xs flex-shrink-0">
                    <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Per</span>
                    <span className="block font-extrabold text-indigo-700 text-lg leading-none mt-0.5">{period.period}</span>
                  </div>
                  
                  <div className="space-y-1 text-xs">
                    <h4 className="font-extrabold text-sm text-slate-900 tracking-tight leading-tight">{period.subject}</h4>
                    <p className="text-slate-500 font-medium flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {period.time}
                    </p>
                    <p className="text-slate-400 text-[10.5px]">Taught by: <strong className="text-slate-700">{period.teacher}</strong></p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ACADEMIC PERFORMANCE (GRADES) REPORT */}
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm space-y-6">
            <div>
              <h3 className="font-extrabold text-lg text-slate-900 tracking-tight flex items-center gap-2">
                <FileCheck2 className="w-5 h-5 text-indigo-600" />
                Comprehensive Academic Progress Reports
              </h3>
              <p className="text-slate-500 text-xs mt-1">Dynamic view showing marks obtained in the latest First Periodic Assessment evaluations.</p>
            </div>

            <div className="overflow-x-auto border border-slate-100 rounded-2xl">
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-slate-700 font-bold">
                    <th className="py-3 px-4">Subject</th>
                    <th className="py-3 px-4 text-center">Marks Obtained</th>
                    <th className="py-3 px-4 text-center">Max Marks</th>
                    <th className="py-3 px-4 text-center">Percentage</th>
                    <th className="py-3 px-4 text-center">Grade</th>
                    <th className="py-3 px-4">Educator Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-slate-600">
                  {activeGrades.map(g => {
                    const percent = Math.round((g.marksObtained / g.maxMarks) * 100);
                    return (
                      <tr key={g.id} className="hover:bg-slate-50/40 transition-colors">
                        <td className="py-3 px-4 font-bold text-slate-900">{g.subject}</td>
                        <td className="py-3 px-4 text-center font-semibold text-slate-800">{g.marksObtained}</td>
                        <td className="py-3 px-4 text-center text-slate-400">{g.maxMarks}</td>
                        <td className="py-3 px-4 text-center">
                          <span className={`inline-block font-mono font-bold px-2 py-0.5 rounded-lg text-[10.5px] ${
                            percent >= 90 ? 'bg-emerald-550/10 text-emerald-700' :
                            percent >= 80 ? 'bg-indigo-50 text-indigo-700' :
                            'bg-slate-100 text-slate-700'
                          }`}>
                            {percent}%
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <strong className="text-slate-900 font-mono text-xs">{g.grade}</strong>
                        </td>
                        <td className="py-3 px-4 text-slate-500 leading-normal text-[11.5px] max-w-xs">{g.remarks}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Performance analysis chart banner */}
            <div className="bg-emerald-50 rounded-2xl p-4 md:p-5 border border-emerald-100 flex flex-col md:flex-row items-center gap-4">
              <div className="bg-white p-3 rounded-xl text-emerald-600 h-11 w-11 flex items-center justify-center shadow-xs flex-shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div className="text-xs md:text-sm text-emerald-800 space-y-0.5 text-center md:text-left flex-1">
                <p className="font-bold">Continuous Comprehensive Development (Aarohi Standard)</p>
                <p className="text-emerald-700 text-xs font-normal">
                  You scored an aggregate ratio of <strong>92.5%</strong> in PA-1 assessments. Keep up python practices, and continue active speech development elocutions!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: HOMEWORK & ATTENDANCE LOGS (SPAN 4) */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* ASSIGNMENTS / HOMEWORK MODULE */}
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-6">
            <div>
              <h3 className="font-extrabold text-lg text-slate-900 tracking-tight flex items-center gap-2">
                <FileClock className="w-5 h-5 text-indigo-600" />
                Assigned Homework
              </h3>
              <p className="text-slate-500 text-xs mt-1">Review active assignments posted by educators for {studentProfile.className}.</p>
            </div>

            <div className="space-y-4">
              {activeHomework.map(hw => {
                // Check if already submitted by active student
                const existingSubmission = hw.submissions?.find(s => s.studentId === studentProfile.id);
                const isAttached = !!attachedFiles[hw.id];
                
                return (
                  <div 
                    key={hw.id}
                    className="border border-slate-100 rounded-2xl p-4 bg-slate-50/50 space-y-3.5 text-xs text-left"
                    id={`student-hw-${hw.id}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-indigo-900 bg-indigo-50 px-2 py-0.5 rounded-lg text-[10px] leading-tight">
                        {hw.subject}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold ${
                        existingSubmission?.status === 'Graded' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                        existingSubmission?.status === 'Submitted' ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                        'bg-amber-50 text-amber-700 border border-amber-100'
                      }`}>
                        {existingSubmission ? existingSubmission.status : 'Pending'}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-900 tracking-tight">{hw.title}</h4>
                      <p className="text-slate-500 text-[10.5px] mt-1 leading-relaxed line-clamp-3 font-normal">
                        {hw.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-400 py-1 border-t border-b border-dashed border-slate-150">
                      <div>
                        <span className="block text-[8px] uppercase tracking-wider text-slate-400">Due Date:</span>
                        <strong className="text-rose-500 font-mono font-bold">{hw.dueDate}</strong>
                      </div>
                      <div>
                        <span className="block text-[8px] uppercase tracking-wider text-slate-400">Posted by:</span>
                        <strong className="text-slate-700 leading-tight block">{hw.createdBy}</strong>
                      </div>
                    </div>

                    {/* GRADING FEEDBACK CORNER IF GRADED */}
                    {existingSubmission?.status === 'Graded' && (
                      <div className="bg-emerald-50/50 border border-emerald-100 p-2.5 rounded-xl space-y-0.5">
                        <span className="block text-[8.5px] uppercase font-bold text-emerald-800 tracking-wider">Educator Grading: {existingSubmission.grade}</span>
                        <p className="text-slate-600 text-[10px] italic">"{existingSubmission.feedback}"</p>
                      </div>
                    )}

                    {/* UPLOAD ACTIONS */}
                    {!existingSubmission && (
                      <div className="space-y-2">
                        <input
                          type="file"
                          id={`hw-upload-${hw.id}`}
                          className="hidden"
                          onChange={e => handleFileChange(hw.id, e)}
                        />
                        
                        {isAttached ? (
                          <div className="bg-emerald-50 p-2 rounded-xl text-[10.5px] flex items-center justify-between border border-emerald-100">
                            <span className="font-medium text-emerald-800 text-xs flex items-center gap-1.5 leading-none">
                              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
                              📄 {attachedFiles[hw.id]}
                            </span>
                            <button
                              type="button"
                              onClick={() => setAttachedFiles(prev => {
                                const copy = { ...prev };
                                delete copy[hw.id];
                                return copy;
                              })}
                            >
                              <X className="w-3.5 h-3.5 text-slate-500" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => document.getElementById(`hw-upload-${hw.id}`)?.click()}
                            className="w-full py-2 bg-white hover:bg-slate-105 border border-slate-200 hover:border-indigo-400 rounded-xl transition-all font-semibold flex items-center justify-center gap-1.5 cursor-pointer text-slate-600 text-[10.5px]"
                          >
                            <Upload className="w-3.5 h-3.5 text-slate-400" />
                            <span>Attach assignment file</span>
                          </button>
                        )}

                        <AnimatePresence>
                          {submittedHw === hw.id ? (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="text-center font-bold text-emerald-700 text-[10.5px]"
                            >
                              Lodge Success! File recorded.
                            </motion.div>
                          ) : (
                            <button
                              type="button"
                              disabled={!isAttached}
                              onClick={() => handleSimulatedSubmit(hw.id)}
                              className={`w-full py-2 rounded-xl font-bold transition-all text-[11px] cursor-pointer ${
                                isAttached
                                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow shadow-indigo-650/10'
                                  : 'bg-slate-150 text-slate-450 cursor-not-allowed border border-transparent'
                              }`}
                            >
                              Lodge Submission
                            </button>
                          )}
                        </AnimatePresence>
                      </div>
                    )}

                    {/* SUBMITTED SUBMISSION STAT CARD */}
                    {existingSubmission && existingSubmission.status === 'Submitted' && (
                      <div className="bg-indigo-50/50 p-2.5 rounded-xl space-y-1 text-slate-605">
                        <span className="block text-[8px] uppercase tracking-wider font-semibold text-slate-400">Attached Document:</span>
                        <span className="block text-[10.5px] font-bold text-indigo-900 leading-none">📄 {existingSubmission.fileName}</span>
                        <p className="text-[9.5px] text-slate-400 mt-1">Submitted at {existingSubmission.submittedAt.split('T')[0]}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ATTENDANCE RECENT CALENDAR SHEET */}
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
            <div>
              <h3 className="font-extrabold text-sm uppercase text-slate-400 tracking-wider">Attendance Calendar Logs</h3>
              <p className="text-slate-500 text-[11px] mt-0.5">Your daily physical present indicators compiled by class teachers.</p>
            </div>

            <div className="space-y-2">
              {studentAttendance.map(log => (
                <div 
                  key={log.date}
                  className="flex items-center justify-between p-2.5 rounded-xl border border-slate-50 bg-slate-50/30 text-xs"
                >
                  <span className="font-bold text-slate-705">{log.date}</span>
                  <span className={`px-2 py-0.5 font-bold rounded-lg text-[9.5px] leading-tight ${
                    log.status === 'Present' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                    log.status === 'Leave' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                    'bg-rose-50 text-rose-700 border border-rose-100'
                  }`}>
                    {log.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
