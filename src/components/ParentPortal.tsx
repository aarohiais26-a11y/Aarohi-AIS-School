import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSchool } from '../context/SchoolContext';
import { 
  CreditCard, 
  Receipt, 
  MessageSquare, 
  BellRing, 
  User, 
  ChevronRight, 
  CheckCircle,
  FileCheck2,
  Award,
  CalendarCheck,
  Send,
  X,
  Printer
} from 'lucide-react';

export default function ParentPortal() {
  const { 
    currentUser, 
    students, 
    grades, 
    fees, 
    chats, 
    attendance, 
    makePayment, 
    sendChatMessage 
  } = useSchool();

  // Resolve parenting profiles
  const student = students.find(s => s.parentId === (currentUser?.parentId || 'prt_1')) || students[0];
  const activeFees = fees.filter(f => f.studentId === student.id);
  const activeGrades = grades.filter(g => g.studentId === student.id);
  
  // Resolve child attendance details
  const childAttendance = attendance.filter(a => a.studentId === student.id);
  const presentCount = childAttendance.filter(a => a.status === 'Present').length;
  const leaveCount = childAttendance.filter(a => a.status === 'Leave').length;
  const attendanceRate = childAttendance.length > 0 
    ? Math.round(((presentCount + leaveCount * 0.5) / childAttendance.length) * 100) 
    : 96;

  // Track fee payment states
  const [selectedFee, setSelectedFee] = useState<any | null>(null);
  const [paymentMethod, setPaymentMethod] = useState('UPI (Paytm)');
  const [paymentSaved, setPaymentSaved] = useState(false);
  const [viewingReceipt, setViewingReceipt] = useState<any | null>(null);

  // Track chat messages thread with Mr. Rajesh Kumar (usr_teacher)
  const [chatInput, setChatInput] = useState('');
  const chatThread = chats.filter(
    c => 
      (c.senderId === currentUser?.id && c.receiverId === 'usr_teacher') ||
      (c.senderId === 'usr_teacher' && c.receiverId === currentUser?.id)
  );

  const handlePaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFee) return;

    makePayment(selectedFee.id, paymentMethod);
    setPaymentSaved(true);
    
    // Auto shift to receipt panel after brief success indicator
    setTimeout(() => {
      setPaymentSaved(false);
      // Fetch updated fee status
      const updated = fees.find(f => f.id === selectedFee.id) || selectedFee;
      setViewingReceipt(updated);
      setSelectedFee(null);
    }, 2000);
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    sendChatMessage('usr_teacher', chatInput.trim());
    setChatInput('');
  };

  return (
    <div className="py-8 px-4 md:px-8 max-w-7xl mx-auto space-y-8" id="parent-portal-root">
      
      {/* PARENT INTRO HEADER */}
      <div className="bg-gradient-to-r from-teal-900 to-emerald-900 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-md">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1 my-1 text-center md:text-left">
            <span className="text-emerald-300 bg-emerald-950 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
              AIS Parent Desk
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Welcome, {currentUser?.name || 'Mr. Amit Sharma'}
            </h2>
            <p className="text-emerald-100 text-xs md:text-sm font-medium">
              Monitoring dashboard for <strong className="text-white underline">{student.name}</strong> ({student.className})
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
            <div className="bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-2xl flex items-center gap-2">
              <CalendarCheck className="w-4 h-4 text-emerald-350" />
              <span>Attendance: <strong>{attendanceRate}%</strong></span>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-2xl flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-300" />
              <span>Exam Status: <strong>PA-1 Cleared</strong></span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: ACADEMICS & FEES (SPAN 8) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* UTILITY BILLINGS & FEES TABLE */}
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-105 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-lg text-slate-900 tracking-tight flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-emerald-600" />
                  Fee Ledger & Term Billings
                </h3>
                <p className="text-slate-500 text-xs mt-1">Settle outstanding science activity or tuition invoices and download bills.</p>
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-100 rounded-2xl">
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-slate-700 font-bold">
                    <th className="py-3.5 px-4 font-extrabold">Fee Type</th>
                    <th className="py-3.5 px-4">Due Date</th>
                    <th className="py-3.5 px-4 text-right font-extrabold">Billing Amount</th>
                    <th className="py-3.5 px-4 text-center">Status</th>
                    <th className="py-3.5 px-4 text-right">Payment Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-slate-650">
                  {activeFees.map(fee => {
                    return (
                      <tr key={fee.id} className="hover:bg-slate-50/40 transition-all font-normal">
                        <td className="py-3.5 px-4 font-bold text-slate-900">{fee.feeType}</td>
                        <td className="py-3.5 px-4 text-slate-550">{fee.dueDate}</td>
                        <td className="py-3.5 px-4 text-right font-semibold text-slate-800">₹{fee.amount.toLocaleString()}</td>
                        <td className="py-3.5 px-4 text-center">
                          <span className={`inline-block font-bold px-2.5 py-0.5 rounded-full text-[10px] ${
                            fee.status === 'Paid' ? 'bg-emerald-50 text-emerald-705 border border-emerald-100' : 'bg-rose-50 text-rose-705 border border-rose-100'
                          }`}>
                            {fee.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          {fee.status === 'Paid' ? (
                            <button
                              onClick={() => setViewingReceipt(fee)}
                              className="text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 font-extrabold text-[11px] px-3 py-1.5 rounded-xl cursor-pointer text-center inline-flex items-center gap-1.5"
                            >
                              <Receipt className="w-3.5 h-3.5" />
                              View Bill Receipt
                            </button>
                          ) : (
                            <button
                              onClick={() => setSelectedFee(fee)}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[11px] px-3.5 py-1.5 rounded-xl block ml-auto shadow cursor-pointer text-center"
                            >
                              Pay Now
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* ACADEMICS PROGRESS BRIEFER */}
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm space-y-6">
            <div>
              <h3 className="font-extrabold text-lg text-slate-900 tracking-tight flex items-center gap-2">
                <FileCheck2 className="w-5 h-5 text-emerald-650" />
                Latest Evaluation Report Overview
              </h3>
              <p className="text-slate-500 text-xs mt-1">Review the continuous grading results published during the periodic evaluation modules.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeGrades.slice(0, 4).map(g => {
                const isExcellent = g.grade === 'A+' || g.grade === 'A';
                return (
                  <div 
                    key={g.id}
                    className="border border-slate-100 p-4 rounded-2xl flex items-start justify-between gap-3 bg-slate-50/45"
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-semibold text-slate-400 block tracking-wider">Course:</span>
                      <h4 className="font-extrabold text-sm text-slate-900 leading-tight block">{g.subject}</h4>
                      <p className="text-slate-500 text-[11px] leading-relaxed italic">"{g.remarks}"</p>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <span className={`w-10 h-10 rounded-xl leading-10 font-bold border block text-center text-xs ${
                        isExcellent ? 'bg-emerald-50 text-emerald-700 border-emerald-150' : 'bg-slate-100 text-slate-705 border-slate-150'
                      }`}>
                        {g.grade}
                      </span>
                      <span className="text-[10px] text-slate-400 block mt-1">{g.marksObtained}/{g.maxMarks}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: MESSENGER & ALERTS (SPAN 4) */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* PARENT-TEACHER IN-APP CHAT LOGS */}
          <div className="bg-white rounded-3xl border border-slate-105 shadow-sm overflow-hidden flex flex-col h-[460px]" id="parent-teacher-chat-wing">
            {/* Thread Header */}
            <div className="bg-slate-900/5 p-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-1.5 leading-none">
                  <MessageSquare className="w-4 h-4 text-indigo-600" />
                  Educators Direct Messenger
                </h4>
                <p className="text-slate-500 text-[10px] mt-1">Direct communication channel with: Mr. Rajesh Kumar</p>
              </div>
            </div>

            {/* Chat Body Scrolls */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-50/20 text-xs">
              {chatThread.map(msg => {
                const isMe = msg.senderId === currentUser?.id;
                return (
                  <div 
                    key={msg.id}
                    className={`flex flex-col max-w-[85%] ${isMe ? 'ml-auto items-end' : 'mr-auto items-start'}`}
                  >
                    <span className="text-[9px] font-bold text-slate-400 pb-1">
                      {isMe ? 'You' : msg.senderName}
                    </span>
                    <div className={`p-3 rounded-2xl leading-relaxed text-[11.5px] ${
                      isMe 
                        ? 'bg-indigo-600 text-white rounded-tr-none' 
                        : 'bg-white border border-slate-150 text-slate-800 rounded-tl-none shadow-xs'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                );
              })}
              
              {chatThread.length === 0 && (
                <p className="text-slate-400 text-center italic py-20">Send Mr. Rajesh a message regarding child performance notes.</p>
              )}
            </div>

            {/* Input bar */}
            <form onSubmit={handleSendChat} className="p-3 border-t border-slate-100 flex gap-2" id="parent-messenger-input-deck">
              <input
                type="text"
                required
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                placeholder="Type response guidelines..."
                className="flex-1 bg-slate-50 border border-slate-200 outline-none text-xs rounded-xl px-3 py-2.5 outline-none focus:bg-white focus:border-indigo-600"
              />
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded-xl cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

          {/* EVENTS ALERT FEED */}
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
            <div>
              <h3 className="font-extrabold text-sm uppercase text-indigo-900 tracking-wider">Alerts & Reminders</h3>
              <p className="text-slate-500 text-[11px] mt-0.5">Real-time indicators processed by School registry desks.</p>
            </div>

            <div className="space-y-3">
              <div className="flex gap-2.5 items-start bg-rose-50 p-3 rounded-xl border border-rose-100 text-xs">
                <BellRing className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-rose-900">PA-1 Cleared Status Notice</h4>
                  <p className="text-rose-750 text-[10.5px] mt-0.5">Continuous Comprehensive evaluations scores published. Verify report details on the core dashboard.</p>
                </div>
              </div>
              
              <div className="flex gap-2.5 items-start bg-indigo-50 p-3 rounded-xl border border-indigo-100 text-xs">
                <BellRing className="w-4 h-4 text-indigo-650 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-indigo-900">Karate Seminar Consent</h4>
                  <p className="text-indigo-750 text-[10.5px] mt-0.5">Regional Grading event schedules on July 3rd require whites and guardian registrations.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL 1: UTILITY CREDIT PAYMENT PANEL */}
      <AnimatePresence>
        {selectedFee && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFee(null)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
              id="payment-modal-backdrop"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl shadow-xl max-w-md w-full relative overflow-hidden z-10 p-6 md:p-8 space-y-6"
              id="payment-modal-panel"
            >
              <button
                onClick={() => setSelectedFee(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-650"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center">
                <div className="mx-auto w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-3">
                  <CreditCard className="w-6 h-6" />
                </div>
                <h4 className="font-extrabold text-xl text-slate-900">Settle School Fee</h4>
                <p className="text-slate-500 text-xs mt-1">Paying bill for: {student.name}</p>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Bill Segment:</span>
                  <strong className="text-slate-800">{selectedFee.feeType}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Due Deadline:</span>
                  <strong className="text-slate-800">{selectedFee.dueDate}</strong>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-150 text-sm">
                  <span className="font-bold text-slate-900">Settling Charge:</span>
                  <strong className="text-emerald-700 font-extrabold font-mono">₹{selectedFee.amount.toLocaleString()}</strong>
                </div>
              </div>

              {paymentSaved ? (
                <div className="py-6 text-center space-y-2" id="payment-success-indicator">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto"
                  >
                    <CheckCircle className="w-6 h-6" />
                  </motion.div>
                  <p className="text-emerald-850 font-bold text-sm">Payment Approved!</p>
                  <p className="text-slate-405 text-xs">Generating physical bill receipt reference...</p>
                </div>
              ) : (
                <form onSubmit={handlePaySubmit} className="space-y-4" id="utility-payment-form">
                  <div className="space-y-3">
                    <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider">Payment Method</label>
                    <select
                      value={paymentMethod}
                      onChange={e => setPaymentMethod(e.target.value)}
                      className="w-full text-xs md:text-sm bg-slate-50 border border-slate-200 focus:bg-white rounded-xl px-4 py-3 outline-none cursor-pointer"
                    >
                      <option value="UPI (Paytm)">UPI Gateway (PhonePe/Paytm)</option>
                      <option value="Netbanking (ICICI)">Interstate Netbanking (ICICI/HDFC)</option>
                      <option value="Debit Card (Visa)">Debit Card (Visa/RuPay)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3 rounded-xl transition-all shadow cursor-pointer text-center"
                  >
                    Proceed with Secure Gateway
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 2: PRISTINE AND DETAILED BILL RECEIPT INVOICE PANEL */}
      <AnimatePresence>
        {viewingReceipt && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setViewingReceipt(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
              id="receipt-modal-backdrop"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl shadow-2xl max-w-lg w-full relative overflow-hidden z-10 border border-slate-100 flex flex-col max-h-[90vh]"
              id="invoice-receipt-panel"
            >
              {/* Header Close button */}
              <button
                onClick={() => setViewingReceipt(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-650 z-20 hover:bg-slate-50 p-1.5 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Invoce paper */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1 bg-[radial-gradient(#f8fafc_1px,transparent_1px)] [background-size:20px_20px] text-xs md:text-sm" id="printable-invoice-paper">
                {/* Branding descriptor */}
                <div className="border-b-2 border-dashed border-slate-200 pb-5 text-center space-y-1.5">
                  <div className="text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md text-[9px] font-extrabold uppercase tracking-widest inline-block leading-none">
                    Aarohi AIS School Billing Desk
                  </div>
                  <h3 className="font-black text-slate-900 text-lg md:text-xl tracking-tight">AAROHI AIS SCHOOL</h3>
                  <p className="text-slate-450 text-[10px] uppercase tracking-wider">Aarohi Science Road, Sector 26, Gandhinagar</p>
                  <p className="text-slate-400 text-[9px]">Tel: +91 98765 43210 | Email: accounts@aarohi.edu</p>
                </div>

                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <span className="block text-[9px] uppercase tracking-wider text-slate-400 font-semibold">Billed To:</span>
                    <strong className="text-slate-900 text-sm block leading-none">{student.name}</strong>
                    <span className="text-slate-505 block">Class: {student.className} ({student.section})</span>
                    <span className="text-slate-400 block font-mono">Admission: {student.admissionNo}</span>
                  </div>
                  <div className="text-right space-y-1">
                    <span className="block text-[9px] uppercase tracking-wider text-slate-400 font-semibold">Receipt details:</span>
                    <strong className="text-indigo-805 block">{viewingReceipt.receiptNo || 'REC-2026-6421'}</strong>
                    <span className="text-slate-505 block">Date: {viewingReceipt.paidDate || '2026-06-23'}</span>
                    <span className="text-slate-400 block">Method: {viewingReceipt.paymentMethod || 'UPI (Paytm)'}</span>
                  </div>
                </div>

                {/* Items ledger */}
                <div className="border-t border-b border-slate-150 py-3.5 space-y-3">
                  <div className="flex justify-between font-bold text-slate-800">
                    <span>Description</span>
                    <span className="text-right">Total Charge</span>
                  </div>

                  <div className="flex justify-between text-slate-650 font-normal">
                    <div className="space-y-0.5">
                      <span className="font-bold text-slate-850 block">{viewingReceipt.feeType}</span>
                      <span className="text-[10px] text-slate-450 block">Term 1 scholastic operations and materials access</span>
                    </div>
                    <span className="font-semibold font-mono">₹{viewingReceipt.amount.toLocaleString()}.00</span>
                  </div>
                </div>

                {/* Total box */}
                <div className="flex justify-between items-center bg-slate-900 text-white p-4 rounded-2xl">
                  <div className="space-y-0.5 text-left">
                    <span className="block text-[8px] uppercase tracking-widest text-[#2ECC71]">Transaction Cleared</span>
                    <span className="block text-xs text-slate-300 font-semibold">Aggregate Bill Amount:</span>
                  </div>
                  <strong className="text-xl md:text-2xl font-black font-mono text-[#2ECC71]">₹{viewingReceipt.amount.toLocaleString()}.00</strong>
                </div>

                {/* physical stamps footer */}
                <div className="pt-2 text-center text-slate-400 text-[10px] space-y-1 italic border-t border-slate-100">
                  <p>Certified Digital Receipt generated by Aarohi AIS CBSE Accounts Panel.</p>
                  <p className="text-[9px]">Thank you for supporting our digital ecosystem!</p>
                </div>
              </div>

              {/* Action buttons */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex gap-3 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => alert('Print stream initialized securely on connected local printer desk.')}
                  className="flex-1 bg-slate-905 bg-slate-900 text-white hover:bg-slate-800 rounded-xl py-2.5 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <Printer className="w-4 h-4 text-emerald-450" />
                  <span>Print Receipt</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewingReceipt(null)}
                  className="bg-white border border-slate-205 hover:bg-slate-50 text-slate-700 rounded-xl px-5 py-2.5 font-semibold text-xs cursor-pointer text-center"
                >
                  Close Receipt
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
