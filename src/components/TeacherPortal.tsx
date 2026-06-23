import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSchool } from '../context/SchoolContext';
import { 
  Users, 
  BookOpen, 
  CalendarCheck, 
  FileEdit, 
  Send, 
  CheckCircle,
  FileSpreadsheet,
  Phone,
  BookmarkPlus,
  HelpCircle
} from 'lucide-react';

export default function TeacherPortal() {
  const { 
    currentUser, 
    students, 
    homework, 
    grades, 
    attendance, 
    createHomework, 
    gradeHomeworkSubmission,
    addExamResult,
    saveAttendanceBatch 
  } = useSchool();

  // Active dates for attendance records
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceStatuses, setAttendanceStatuses] = useState<{ [key: string]: 'Present' | 'Absent' | 'Leave' }>(() => {
    const initial: { [key: string]: 'Present' | 'Absent' | 'Leave' } = {};
    students.forEach(s => {
      initial[s.id] = 'Present';
    });
    return initial;
  });
  const [attendanceSuccess, setAttendanceSuccess] = useState(false);

  // Homework creator states
  const [newHw, setNewHw] = useState({
    className: 'Class 8',
    subject: 'Computer Science',
    title: '',
    description: '',
    dueDate: '2026-06-30'
  });
  const [hwSuccess, setHwSuccess] = useState(false);

  // Homework grading states
  const [gradingHwId, setGradingHwId] = useState<string | null>(null);
  const [gradingStudentId, setGradingStudentId] = useState<string | null>(null);
  const [gradeInput, setGradeInput] = useState('A+');
  const [feedbackInput, setFeedbackInput] = useState('');
  const [gradeSaved, setGradeSaved] = useState(false);

  // Marks Scorer states
  const [scorer, setScorer] = useState({
    studentId: students[0]?.id || '',
    examName: 'First Periodic Assessment (PA-1)',
    subject: 'Computer Science',
    marks: '45',
    maxMarks: '50',
    remarks: 'Outstanding analytical capability.'
  });
  const [scorerSuccess, setScorerSuccess] = useState(false);

  const classesList = ['Class 7', 'Class 8', 'Class 9', 'Class 10'];
  const subjectsList = ['Computer Science', 'Mathematics', 'Physics & Chemistry', 'English', 'Social Studies'];

  // Submissions lists
  const currentTeacherHw = homework.filter(h => h.createdBy.includes(currentUser?.name.split(' ').slice(-1)[0] || 'Kumar'));

  // Handler functions
  const handleAttendanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const records = Object.keys(attendanceStatuses).map(studentId => ({
      studentId,
      status: attendanceStatuses[studentId]
    }));

    saveAttendanceBatch(attendanceDate, records);
    setAttendanceSuccess(true);
    setTimeout(() => setAttendanceSuccess(false), 3000);
  };

  const handleHwSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHw.title || !newHw.description) return;

    createHomework({
      className: newHw.className,
      subject: newHw.subject,
      title: newHw.title,
      description: newHw.description,
      dueDate: newHw.dueDate,
      createdBy: currentUser?.name || 'Mr. Rajesh Kumar'
    });

    setHwSuccess(true);
    setTimeout(() => {
      setHwSuccess(false);
      setNewHw(prev => ({
        ...prev,
        title: '',
        description: ''
      }));
    }, 3000);
  };

  const handleGradeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gradingHwId || !gradingStudentId) return;

    gradeHomeworkSubmission(gradingHwId, gradingStudentId, gradeInput, feedbackInput);
    setGradeSaved(true);
    setTimeout(() => {
      setGradeSaved(false);
      setGradingHwId(null);
      setGradingStudentId(null);
      setFeedbackInput('');
    }, 2000);
  };

  const handleScorerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scorer.studentId || !scorer.marks || !scorer.maxMarks) return;

    addExamResult({
      studentId: scorer.studentId,
      examName: scorer.examName,
      subject: scorer.subject,
      marksObtained: parseInt(scorer.marks),
      maxMarks: parseInt(scorer.maxMarks),
      grade: parseInt(scorer.marks) >= 45 ? 'A+' : 
             parseInt(scorer.marks) >= 40 ? 'A' : 
             parseInt(scorer.marks) >= 35 ? 'B+' : 'B',
      remarks: scorer.remarks
    });

    setScorerSuccess(true);
    setTimeout(() => {
      setScorerSuccess(false);
      setScorer(prev => ({
        ...prev,
        marks: '45',
        remarks: 'Great progression shown.'
      }));
    }, 3000);
  };

  return (
    <div className="py-8 px-4 md:px-8 max-w-7xl mx-auto space-y-8" id="teacher-portal-root">
      
      {/* TEACHER BANNER */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-md">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-blue-300 bg-blue-950 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
              AIS Licensed Educator Panel
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Welcome, {currentUser?.name || 'Mr. Rajesh Kumar'}
            </h2>
            <p className="text-slate-350 text-xs md:text-sm font-medium">
              Class Teacher of: <span className="text-[#3498DB] font-bold underline">Class 8-A</span> | Department of Computing Science
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl flex items-center gap-3 border border-white/15">
            <Users className="w-5 h-5 text-indigo-300" />
            <div className="text-xs text-left">
              <span className="block text-[9px] uppercase tracking-wider text-slate-350">Supervised Students</span>
              <strong className="block text-sm text-white leading-normal">{students.length} active pupils</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: ATTENDANCE ENTRY & ASSIGNMENTS CREATOR (SPAN 8) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* DAILY ATTENDANCE BATCH ENTRY FORM */}
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm space-y-5">
            <div>
              <h3 className="font-extrabold text-lg text-slate-900 tracking-tight flex items-center gap-2">
                <CalendarCheck className="w-5 h-5 text-indigo-700" />
                Attendances Sheet Compiler
              </h3>
              <p className="text-slate-500 text-xs mt-1">Compile attendance records for {currentUser?.role === 'admin' ? 'All Classes' : 'Class 8-A'} instantly.</p>
            </div>

            <form onSubmit={handleAttendanceSubmit} className="space-y-4" id="attendance-compiler-form">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div className="text-xs text-slate-600">
                  <label className="block text-slate-500 font-bold uppercase text-[9px] tracking-wider mb-1">Target Assessment Date</label>
                  <input
                    type="date"
                    required
                    value={attendanceDate}
                    onChange={e => setAttendanceDate(e.target.value)}
                    className="bg-white border border-slate-205 rounded-xl px-3.5 py-1.5 outline-none font-semibold text-slate-805"
                  />
                </div>

                {attendanceSuccess ? (
                  <span className="text-emerald-700 font-bold flex items-center gap-1.5 text-xs">
                    <CheckCircle className="w-4 h-4" /> Attendance Sheet Saved!
                  </span>
                ) : (
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-xl shadow-xs cursor-pointer"
                  >
                    Batch File Attendance
                  </button>
                )}
              </div>

              {/* Student list rows */}
              <div className="divide-y divide-slate-100 border border-slate-100 rounded-2xl overflow-hidden bg-white text-xs md:text-sm">
                {students.map(std => (
                  <div key={std.id} className="flex items-center justify-between p-4 bg-white hover:bg-slate-50/10">
                    <div className="space-y-1">
                      <strong className="text-slate-900 font-bold block">{std.name}</strong>
                      <span className="text-slate-400 text-[10.5px]">Roll: {std.rollNo} | {std.className}</span>
                    </div>

                    {/* Attendance radios */}
                    <div className="flex items-center gap-1.5 bg-slate-50 p-1 rounded-xl border border-slate-150">
                      {(['Present', 'Absent', 'Leave'] as const).map(status => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setAttendanceStatuses(p => ({ ...p, [std.id]: status }))}
                          className={`px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                            attendanceStatuses[std.id] === status
                              ? status === 'Present' ? 'bg-emerald-600 text-white shadow' :
                                status === 'Leave' ? 'bg-amber-500 text-white shadow' :
                                'bg-rose-600 text-white shadow'
                              : 'text-slate-500 hover:bg-slate-100'
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </form>
          </div>

          {/* HOMEWORK CREATOR & GRADER */}
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm space-y-6">
            <div>
              <h3 className="font-extrabold text-lg text-slate-950 tracking-tight flex items-center gap-2">
                <FileEdit className="w-5 h-5 text-indigo-700" />
                Syllabus Curriculum & Homework Center
              </h3>
              <p className="text-slate-500 text-xs mt-1">Issue new interactive tasks, code exercises, or evaluate existing student submissions.</p>
            </div>

            {/* Posting Form */}
            <form onSubmit={handleHwSubmit} className="space-y-4 bg-slate-50/60 p-5 rounded-2xl border border-slate-100" id="teacher-homework-creator-form">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-2">
                <BookOpen className="w-4 h-4 text-indigo-600" />
                Issue New Course assignment
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs md:text-sm">
                <div>
                  <label className="block text-slate-705 font-bold uppercase text-[9px] tracking-wider mb-1">Target Class</label>
                  <select
                    value={newHw.className}
                    onChange={e => setNewHw(p => ({ ...p, className: e.target.value }))}
                    className="w-full bg-white border border-slate-200 focus:border-indigo-650 rounded-xl px-3 py-2.5 outline-none font-medium cursor-pointer text-slate-800"
                  >
                    {classesList.map(cl => (
                      <option key={cl} value={cl}>{cl}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-705 font-bold uppercase text-[9px] tracking-wider mb-1">Subject</label>
                  <select
                    value={newHw.subject}
                    onChange={e => setNewHw(p => ({ ...p, subject: e.target.value }))}
                    className="w-full bg-white border border-slate-200 focus:border-indigo-650 rounded-xl px-3 py-2.5 outline-none font-medium cursor-pointer text-slate-800"
                  >
                    {subjectsList.map(sb => (
                      <option key={sb} value={sb}>{sb}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-705 font-bold uppercase text-[9px] tracking-wider mb-1">Due Deadline</label>
                  <input
                    type="date"
                    required
                    value={newHw.dueDate}
                    onChange={e => setNewHw(p => ({ ...p, dueDate: e.target.value }))}
                    className="w-full bg-white border border-slate-205 rounded-xl px-3 py-2.5 outline-none font-medium font-semibold text-slate-800"
                  />
                </div>
              </div>

              <div className="text-xs md:text-sm">
                <label className="block text-slate-750 font-bold uppercase text-[9px] tracking-wider mb-1">Assignment Title</label>
                <input
                  type="text"
                  required
                  value={newHw.title}
                  onChange={e => setNewHw(p => ({ ...p, title: e.target.value }))}
                  placeholder="e.g. Iterators and Lists logic practice sheet"
                  className="w-full bg-white border border-slate-200 focus:border-indigo-650 rounded-xl px-3.5 py-2.5 outline-none focus:ring-1 focus:ring-indigo-650/15"
                />
              </div>

              <div className="text-xs md:text-sm">
                <label className="block text-slate-750 font-bold uppercase text-[9px] tracking-wider mb-1">Detailed Instructions</label>
                <textarea
                  rows={3}
                  required
                  value={newHw.description}
                  onChange={e => setNewHw(p => ({ ...p, description: e.target.value }))}
                  placeholder="Provide precise objectives on files expectations, calculations bounds, or grading structures..."
                  className="w-full bg-white border border-slate-200 focus:border-indigo-650 rounded-xl px-3.5 py-2.5 outline-none resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-1">
                {hwSuccess ? (
                  <span className="text-emerald-700 font-bold text-xs flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" /> Assignment Posted Successfully!
                  </span>
                ) : (
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-xl shadow cursor-pointer"
                  >
                    Post Assignment
                  </button>
                )}
              </div>
            </form>

            {/* Submissions list evaluation view */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-400">Review Student Submissions:</h4>

              <div className="space-y-3">
                {currentTeacherHw.map(hw => (
                  <div key={hw.id} className="bg-slate-50/50 border border-slate-100 rounded-2xl p-4 text-xs text-left space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <strong className="text-slate-905 block">{hw.title}</strong>
                        <span className="text-slate-400 text-[10px]">Due: {hw.dueDate} | Class: {hw.className}</span>
                      </div>
                      <span className="bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-lg text-[9.5px] font-bold">
                        {hw.submissions?.length || 0} Lodged
                      </span>
                    </div>

                    {/* Show list of student files */}
                    <div className="space-y-2 pt-2 border-t border-slate-150/40">
                      {hw.submissions?.map(sub => (
                        <div key={sub.studentId} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-white border border-slate-100 rounded-xl gap-3">
                          <div className="space-y-0.5">
                            <span className="font-bold text-slate-900 block">{sub.studentName}</span>
                            <span className="text-slate-500 font-medium flex items-center gap-1 leading-none text-[10px]">
                              📁 {sub.fileName}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            {sub.status === 'Graded' ? (
                              <span className="text-[10px] bg-emerald-50 text-emerald-850 font-bold border border-emerald-100 px-2.5 py-1 rounded-lg">
                                Graded: {sub.grade}
                              </span>
                            ) : (
                              <button
                                onClick={() => {
                                  setGradingHwId(hw.id);
                                  setGradingStudentId(sub.studentId);
                                }}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[10.5px] px-3 py-1.5 rounded-lg cursor-pointer"
                              >
                                Evaluate & Grade
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                      
                      {(!hw.submissions || hw.submissions.length === 0) && (
                        <p className="text-[10.5px] text-slate-450 italic pl-1">No file submissions received for this coursework.</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: DIRECT MARKS SCORER & GUARDIANS DIRECTORY (SPAN 4) */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* PA-1 ACADEMIC MARKS SCORER FEED */}
          <div className="bg-white rounded-3xl p-6 border border-slate-105 shadow-sm space-y-5">
            <div>
              <h3 className="font-extrabold text-sm uppercase text-slate-900 tracking-wider">Fast PA-1 Marks Scorer</h3>
              <p className="text-slate-500 text-[11px] mt-0.5">Scoring board. Immediately saves exam results onto student report cards.</p>
            </div>

            <form onSubmit={handleScorerSubmit} className="space-y-3.5 text-xs text-left" id="marks-scorer-form">
              <div>
                <label className="block text-slate-500 font-bold uppercase text-[8.5px] tracking-wider mb-1">Select Student</label>
                <select
                  value={scorer.studentId}
                  onChange={e => setScorer(p => ({ ...p, studentId: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl px-3 py-2.5 font-medium cursor-pointer text-slate-800"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.className})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-500 font-bold uppercase text-[8.5px] tracking-wider mb-1">Marks Obtained</label>
                  <input
                    type="number"
                    max="50"
                    required
                    value={scorer.marks}
                    onChange={e => setScorer(p => ({ ...p, marks: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-205 rounded-xl px-3 py-2.5 outline-none font-bold text-slate-805 text-center font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 font-bold uppercase text-[8.5px] tracking-wider mb-1">Max Marks</label>
                  <input
                    type="number"
                    disabled
                    value={scorer.maxMarks}
                    className="w-full bg-slate-100 border border-slate-205 rounded-xl px-3 py-2.5 outline-none font-mono text-center text-slate-450"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-500 font-bold uppercase text-[8.5px] tracking-wider mb-1">Subject</label>
                <select
                  value={scorer.subject}
                  onChange={e => setScorer(p => ({ ...p, subject: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl px-3 py-2.5 font-medium cursor-pointer text-slate-805"
                >
                  {subjectsList.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-500 font-bold uppercase text-[8.5px] tracking-wider mb-1">Educator Diagnostic Remarks</label>
                <textarea
                  rows={2}
                  required
                  value={scorer.remarks}
                  onChange={e => setScorer(p => ({ ...p, remarks: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl px-3 py-2.5"
                />
              </div>

              {scorerSuccess ? (
                <span className="text-emerald-700 font-bold text-xs flex items-center justify-center gap-1 py-1 bg-emerald-50 rounded-xl">
                  <CheckCircle className="w-4 h-4" /> Result Card Saved Successfully!
                </span>
              ) : (
                <button
                  type="submit"
                  className="w-full bg-indigo-650 hover:bg-indigo-700 bg-indigo-600 text-white font-extrabold py-2.5 rounded-xl shadow cursor-pointer text-center"
                >
                  Submit Academic Scores
                </button>
              )}
            </form>
          </div>

          {/* GUARDIANS DIRECT DIRECTORY */}
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
            <div>
              <h3 className="font-extrabold text-sm uppercase text-slate-400 tracking-wider">Parents Contact Book</h3>
              <p className="text-slate-500 text-[11px] mt-0.5">Quick access registry lines to coordinate student developmental objectives with guardians.</p>
            </div>

            <div className="space-y-3">
              {students.slice(0, 3).map(std => (
                <div key={std.id} className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between text-xs">
                  <div className="space-y-0.5">
                    <strong className="text-slate-900 block font-bold leading-tight">{std.name}</strong>
                    <span className="text-slate-400 text-[10px]">Father: Amit Sharma</span>
                  </div>
                  <a
                    href={`tel:${std.phone}`}
                    className="p-2 bg-emerald-550/10 text-emerald-700 hover:bg-emerald-550/15 rounded-xl transition-all"
                    title="Call parent"
                  >
                    <Phone className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* DETAILED GRADING DRAWER MODAL */}
      <AnimatePresence>
        {gradingHwId && gradingStudentId && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setGradingHwId(null);
                setGradingStudentId(null);
              }}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
              id="grading-modal-backdrop"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 md:p-8 shadow-xl max-w-md w-full relative z-10 space-y-5 text-xs md:text-sm"
              id="grading-modal-panel"
            >
              <h4 className="font-black text-lg text-slate-900 tracking-tight flex items-center gap-1.5">
                <BookmarkPlus className="w-5 h-5 text-indigo-700" />
                Grade Student Submission
              </h4>

              <form onSubmit={handleGradeSubmit} className="space-y-4" id="grading-modal-form">
                <div>
                  <label className="block text-slate-705 font-bold uppercase text-[9px] tracking-wider mb-1">Evaluation Score Grade</label>
                  <select
                    value={gradeInput}
                    onChange={e => setGradeInput(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white rounded-xl px-3 py-2.5 outline-none font-bold"
                  >
                    <option value="A+">Grade A+ (Outstanding / Excellent)</option>
                    <option value="A">Grade A (Thorough / Consistent)</option>
                    <option value="B+">Grade B+ (Meritable Progression)</option>
                    <option value="B">Grade B (Passable Progression)</option>
                    <option value="C">Grade C (Requires Assistance)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-705 font-bold uppercase text-[9px] tracking-wider mb-1">Constructive Feedback Remarks</label>
                  <textarea
                    rows={3}
                    required
                    value={feedbackInput}
                    onChange={e => setFeedbackInput(e.target.value)}
                    placeholder="Provide specific guidelines on calculations indices or formatting improvements..."
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white outline-none rounded-xl p-3 resize-none text-xs"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setGradingHwId(null);
                      setGradingStudentId(null);
                    }}
                    className="px-4 py-2 hover:bg-slate-50 border border-slate-205 text-slate-600 rounded-lg font-semibold text-xs transition-colors"
                  >
                    Discard Evaluation
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2 bg-indigo-650 hover:bg-indigo-700 bg-indigo-600 text-white rounded-lg font-bold text-xs"
                  >
                    {gradeSaved ? 'Evaluating...' : 'File Grade'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
