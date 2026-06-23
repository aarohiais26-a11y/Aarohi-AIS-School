import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle, 
  Navigation, 
  Linkedin, 
  Facebook, 
  Youtube, 
  Plus, 
  Minus 
} from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Enquiry',
    message: ''
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [mapZoom, setMapZoom] = useState(1);
  const [hoveredLandmark, setHoveredLandmark] = useState<string | null>(null);

  const keyEnquiries = [
    'General Enquiry',
    'Admissions (Pre-Nursery to Class 11)',
    'Transfer Certificates & Documents',
    'Careers & Teaching Positions',
    'Teacher Assistance & Portal Help'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.message) return;
    
    // Save to localStorage simulation
    let existingInquiries: any[] = [];
    try {
      existingInquiries = JSON.parse(localStorage.getItem('school_contact_inquiries') || '[]');
    } catch (e) {
      existingInquiries = [];
    }
    const newInquiry = {
      ...formData,
      id: `inq_${Date.now()}`,
      submittedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem('school_contact_inquiries', JSON.stringify([newInquiry, ...existingInquiries]));
    } catch (e) {
      // Skip or mock save in memory
    }
    
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'General Enquiry',
        message: ''
      });
    }, 4000);
  };

  return (
    <div className="py-10 px-4 md:px-8 max-w-7xl mx-auto" id="contact-section">
      <div className="text-center mb-12">
        <span className="text-rose-700 bg-rose-50 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
          Reach Out to Us
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2 tracking-tight">
          Contact Us & Support Center
        </h2>
        <p className="text-slate-600 mt-3 max-w-2xl mx-auto text-sm md:text-base">
          Do you have questions about the curriculum, fee payments, or admissions for 2026? Drop us a line or explore our campus location.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: CONTACT DETAILS DESK */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-150 shadow-sm space-y-6">
            <h3 className="font-extrabold text-xl text-slate-900 tracking-tight flex items-center gap-2">
              <span className="w-2.5 h-6 bg-rose-500 rounded-full inline-block" />
              Administrative Desks
            </h3>
            
            <div className="space-y-5 text-sm">
              {/* Location Address */}
              <div className="flex gap-4">
                <div className="bg-rose-50 text-rose-600 p-3 rounded-2xl h-11 w-11 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Campus Address</h4>
                  <p className="text-slate-600 mt-1 leading-relaxed">
                    Aarohi Science Road, Block-G, Sector 26,<br />
                    Gandhinagar, Gujarat 382026, India
                  </p>
                </div>
              </div>

              {/* Telephone Numbers */}
              <div className="flex gap-4">
                <div className="bg-emerald-50 text-emerald-600 p-3 rounded-2xl h-11 w-11 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Phone Directory</h4>
                  <p className="text-slate-600 mt-1 space-y-0.5">
                    <span className="block font-medium">+91 98765 43210 (Admissions)</span>
                    <span className="block">+91 2712 233440 (Front Desk Desk)</span>
                  </p>
                </div>
              </div>

              {/* Email Communications */}
              <div className="flex gap-4">
                <div className="bg-blue-50 text-blue-600 p-3 rounded-2xl h-11 w-11 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Email Address</h4>
                  <p className="text-slate-600 mt-1 space-y-0.5">
                    <span className="block font-medium text-emerald-700">admission@aarohi.edu</span>
                    <span className="block">info@aarohi.edu</span>
                  </p>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex gap-4">
                <div className="bg-amber-50 text-amber-600 p-3 rounded-2xl h-11 w-11 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Working Hours</h4>
                  <p className="text-slate-600 mt-1 text-xs md:text-sm">
                    <span className="block">Monday - Friday: 8:00 AM - 2:00 PM</span>
                    <span className="block">Saturday: 8:00 AM - 12:00 PM (1st & 3rd only)</span>
                    <span className="block text-rose-500 font-medium">Sunday: Closed for maintenance</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-slate-500 text-xs font-medium">Follow AIS Online:</span>
              <div className="flex gap-3 text-slate-400">
                <a href="#facebook" className="hover:text-blue-600 transition-colors"><Facebook className="w-4.5 h-4.5" /></a>
                <a href="#linkedin" className="hover:text-indigo-600 transition-colors"><Linkedin className="w-4.5 h-4.5" /></a>
                <a href="#youtube" className="hover:text-rose-600 transition-colors"><Youtube className="w-4.5 h-4.5" /></a>
              </div>
            </div>
          </div>

          {/* CUSTOM INTERACTIVE SVG MAP */}
          <div className="bg-slate-950 text-white rounded-3xl p-5 border border-slate-900 shadow-md relative overflow-hidden h-72 flex flex-col justify-between">
            <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
            
            <div className="z-10 flex justify-between items-start">
              <div>
                <h4 className="font-bold text-sm tracking-tight flex items-center gap-1.5 text-rose-300">
                  <Navigation className="w-4 h-4 animate-pulse" />
                  AIS Interactive Campus Map
                </h4>
                <p className="text-slate-400 text-[11px] mt-0.5">Custom digital rendering. Hover landmarks to preview.</p>
              </div>
              <div className="flex gap-1.5 bg-slate-900/80 p-1 rounded-xl border border-white/5">
                <button 
                  onClick={() => setMapZoom(prev => Math.min(prev + 0.2, 1.8))} 
                  className="hover:bg-slate-800 p-1 rounded-md text-slate-300 hover:text-white"
                  title="Zoom In"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={() => setMapZoom(prev => Math.max(prev - 0.2, 0.8))} 
                  className="hover:bg-slate-800 p-1 rounded-md text-slate-300 hover:text-white"
                  title="Zoom Out"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Simulated Map Canvas */}
            <div className="flex-1 my-3 relative overflow-hidden bg-slate-900/60 rounded-2xl border border-white/5 flex items-center justify-center">
              <motion.div 
                style={{ scale: mapZoom }} 
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="w-full h-full relative"
              >
                <svg viewBox="0 0 400 200" className="w-full h-full text-slate-600 font-sans" xmlns="http://www.w3.org/2000/svg">
                  {/* Grid Lines */}
                  <line x1="0" y1="50" x2="400" y2="50" stroke="#1e293b" strokeWidth="0.5" />
                  <line x1="0" y1="100" x2="400" y2="100" stroke="#1e293b" strokeWidth="0.5" />
                  <line x1="0" y1="150" x2="400" y2="150" stroke="#1e293b" strokeWidth="0.5" />
                  <line x1="100" y1="0" x2="100" y2="200" stroke="#1e293b" strokeWidth="0.5" />
                  <line x1="200" y1="0" x2="200" y2="200" stroke="#1e293b" strokeWidth="0.5" />
                  <line x1="300" y1="0" x2="300" y2="200" stroke="#1e293b" strokeWidth="0.5" />

                  {/* High Roads */}
                  <path d="M 0,100 L 400,100" stroke="#475569" strokeWidth="12" fill="none" /> {/* Sector Main Road */}
                  <path d="M 180,0 L 180,200" stroke="#475569" strokeWidth="8" fill="none" /> {/* AIS Science Road */}

                  {/* Landmarks Roads names */}
                  <text x="10" y="93" fill="#94a3b8" fontSize="6px" letterSpacing="0.5">SECTOR MAIN HIGHWAY Road</text>
                  <text x="186" y="20" fill="#94a3b8" fontSize="6px" transform="rotate(90 186 20)">AAROHI SCIENCE ROAD</text>

                  {/* Landmark: Royal Green Garden */}
                  <rect 
                    x="20" y="20" width="80" height="50" rx="4" fill="#064e3b" stroke="#059669" strokeWidth="1" 
                    className="cursor-pointer transition-opacity hover:opacity-80"
                    onMouseEnter={() => setHoveredLandmark('Royal Green Sector Park')}
                    onMouseLeave={() => setHoveredLandmark(null)}
                  />
                  <text x="30" y="47" fill="#a7f3d0" fontSize="7px" fontWeight="bold">Royal Green Park</text>

                  {/* Landmark: Central Metro Station */}
                  <rect 
                    x="290" y="20" width="80" height="40" rx="4" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="1" 
                    className="cursor-pointer transition-opacity hover:opacity-80"
                    onMouseEnter={() => setHoveredLandmark('Central Metro Terminus (2 mins walk)')}
                    onMouseLeave={() => setHoveredLandmark(null)}
                  />
                  <text x="300" y="43" fill="#bfdbfe" fontSize="6.5px" fontWeight="bold">Sector Metro Station</text>

                  {/* Aarohi AIS School Core Campus */}
                  <rect 
                    x="220" y="115" width="110" height="70" rx="6" fill="#134e4a" stroke="#10b981" strokeWidth="1.5" 
                    className="animate-pulse cursor-pointer"
                    onMouseEnter={() => setHoveredLandmark('Aarohi AIS School AC Campus (You are here)')}
                    onMouseLeave={() => setHoveredLandmark(null)}
                  />
                  <text x="232" y="145" fill="#f0fdf4" fontSize="8px" fontWeight="extrabold">AAROHI AIS SCHOOL</text>
                  <text x="232" y="157" fill="#6ee7b7" fontSize="6px">Digital CBSE Campus</text>

                  {/* Central Map Pin */}
                  <g transform="translate(275, 120)">
                    <circle cx="0" cy="0" r="4" fill="#ef4444" />
                    <line x1="0" y1="0" x2="0" y2="-10" stroke="#ef4444" strokeWidth="1.5" />
                  </g>
                </svg>
              </motion.div>

              {/* Hover Details overlay inside */}
              <div className="absolute bottom-2 left-2 right-2 bg-slate-950/90 text-white p-1.5 rounded-lg border border-white/10 text-[10px] flex items-center justify-between z-15">
                <span className="font-semibold text-rose-300">Target Info: </span>
                <span className="text-slate-200 text-right line-clamp-1">
                  {hoveredLandmark || 'Hover over sectors to navigate'}
                </span>
              </div>
            </div>

            <div className="text-[10px] text-slate-500 font-medium z-10 flex justify-between items-center bg-slate-900/45 px-3 py-1 rounded-xl">
              <span>GPS: 23°13\'N 72°39\'E</span>
              <span className="text-emerald-400">● Safe Secure Zone Rated</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: INQUIRY FORM */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-150 shadow-sm relative overflow-hidden">
            <h3 className="font-extrabold text-xl text-slate-900 tracking-tight flex items-center gap-2 mb-6">
              <span className="w-2.5 h-6 bg-rose-500 rounded-full inline-block" />
              Admission & General Enquiries
            </h3>

            <AnimatePresence>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="py-12 text-center space-y-4"
                  id="contact-enquiry-success"
                >
                  <div className="mx-auto w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h4 className="text-slate-900 font-extrabold text-2xl tracking-tight">Enquiry Logged Successfully!</h4>
                  <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-bold text-slate-800">{formData.name}</span>. Our desk officer has logged this request in Category <span className="font-bold text-emerald-800">{formData.subject}</span>. A detailed prospectus call has been queued to <span className="underline">{formData.email}</span>.
                  </p>
                  <div className="pt-2 text-[11px] text-slate-400">
                    Response Reference ID: AIS-ENQ-{Math.floor(202600 + Math.random() * 500)}
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" id="contact-enquiry-form">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
                        Your Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                        className="w-full text-sm bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-rose-500/10 focus:border-rose-500 rounded-xl px-4 py-3 outline-none transition-all placeholder:text-slate-400"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
                        Mobile Phone <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))}
                        className="w-full text-sm bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-rose-500/10 focus:border-rose-500 rounded-xl px-4 py-3 outline-none transition-all placeholder:text-slate-400"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                      className="w-full text-sm bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-rose-500/10 focus:border-rose-500 rounded-xl px-4 py-3 outline-none transition-all placeholder:text-slate-400"
                      placeholder="johndoe@gmail.com"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
                      Select Enquiry Category
                    </label>
                    <select
                      value={formData.subject}
                      onChange={e => setFormData(p => ({ ...p, subject: e.target.value }))}
                      className="w-full text-sm bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-rose-500/10 focus:border-rose-500 rounded-xl px-4 py-3 outline-none transition-all cursor-pointer text-slate-800"
                    >
                      {keyEnquiries.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
                      Message / Inquiry Details <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                      className="w-full text-sm bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-rose-500/10 focus:border-rose-500 rounded-xl px-4 py-3 outline-none transition-all placeholder:text-slate-400 resize-none"
                      placeholder="Specify the inquiries, subject interests, previous school records or specific guidance requested..."
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-sm shadow-rose-550/20 active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Official Enquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
