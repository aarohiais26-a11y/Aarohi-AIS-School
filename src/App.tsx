/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SchoolProvider, useSchool } from './context/SchoolContext';
import HomeDashboard from './components/HomeDashboard';
import FacilitiesSection from './components/FacilitiesSection';
import AdmissionsModule from './components/AdmissionsModule';
import CommunicationCenter from './components/CommunicationCenter';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import StudentPortal from './components/StudentPortal';
import ParentPortal from './components/ParentPortal';
import TeacherPortal from './components/TeacherPortal';
import AdminPanel from './components/AdminPanel';

import { 
  Menu, 
  X, 
  GraduationCap, 
  Home, 
  BookOpen, 
  FileSpreadsheet, 
  Megaphone, 
  Image as ImageIcon, 
  MapPin, 
  User, 
  LogIn, 
  LogOut, 
  ChevronRight, 
  ShieldAlert, 
  Sparkles,
  Users,
  Compass
} from 'lucide-react';

function SchoolManagementApp() {
  const { currentUser, login, logout } = useSchool();
  const [activeTab, setActiveTab] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [personaHubOpen, setPersonaHubOpen] = useState(false);

  // Quick Sign In simulation helpers
  const handleAutoLogin = (email: string, role: string) => {
    login(email, role);
    setMobileMenuOpen(false);
    
    // Auto navigate to corresponding dashboard tab
    if (role === 'student') setActiveTab('student-portal');
    else if (role === 'parent') setActiveTab('parent-portal');
    else if (role === 'teacher') setActiveTab('teacher-portal');
    else if (role === 'admin') setActiveTab('admin-panel');
  };

  const navLinks = [
    { id: 'home', label: 'Home Dashboard', icon: <Home className="w-4 h-4" />, role: 'all' },
    { id: 'facilities', label: 'Facilities', icon: <BookOpen className="w-4 h-4" />, role: 'all' },
    { id: 'admissions', label: 'Admissions', icon: <FileSpreadsheet className="w-4 h-4" />, role: 'all' },
    { id: 'circulars', label: 'Circular Notices', icon: <Megaphone className="w-4 h-4" />, role: 'all' },
    { id: 'gallery', label: 'Gallery', icon: <ImageIcon className="w-4 h-4" />, role: 'all' },
    { id: 'contact', label: 'Contact Us', icon: <MapPin className="w-4 h-4" />, role: 'all' },
  ];

  const portalLinks = [
    { id: 'student-portal', label: 'Student Portal', role: 'student' },
    { id: 'parent-portal', label: 'Parent Portal', role: 'parent' },
    { id: 'teacher-portal', label: 'Teacher Portal', role: 'teacher' },
    { id: 'admin-panel', label: 'Admin Panel', role: 'admin' },
  ];

  const renderActiveScreen = () => {
    // Check role boundaries
    if (activeTab === 'student-portal' && currentUser?.role !== 'student') {
      return renderLoginWall('student', 'usr_student', 'aanya@aarohi.edu', 'Aanya Sharma');
    }
    if (activeTab === 'parent-portal' && currentUser?.role !== 'parent') {
      return renderLoginWall('parent', 'usr_parent', 'parent@gmail.com', 'Mr. Amit Sharma');
    }
    if (activeTab === 'teacher-portal' && currentUser?.role !== 'teacher') {
      return renderLoginWall('teacher', 'usr_teacher', 'rajesh.kumar@aarohi.edu', 'Mr. Rajesh Kumar');
    }
    if (activeTab === 'admin-panel' && currentUser?.role !== 'admin') {
      return renderLoginWall('admin', 'usr_admin', 'admin@aarohi.edu', 'Mrs. Shweta Shah');
    }

    switch(activeTab) {
      case 'home':
        return <HomeDashboard setActiveTab={setActiveTab} />;
      case 'facilities':
        return <FacilitiesSection />;
      case 'admissions':
        return <AdmissionsModule />;
      case 'circulars':
        return <CommunicationCenter />;
      case 'gallery':
        return <GallerySection />;
      case 'contact':
        return <ContactSection />;
      case 'student-portal':
        return <StudentPortal />;
      case 'parent-portal':
        return <ParentPortal />;
      case 'teacher-portal':
        return <TeacherPortal />;
      case 'admin-panel':
        return <AdminPanel />;
      default:
        return <HomeDashboard setActiveTab={setActiveTab} />;
    }
  };

  const renderLoginWall = (role: string, id: string, defaultEmail: string, presetName: string) => {
    return (
      <div className="py-20 px-4 max-w-xl mx-auto space-y-8" id="portal-login-wall">
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-150 shadow-lg text-center space-y-6">
          <div className="mx-auto w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center text-rose-500">
            <ShieldAlert className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h3 className="font-extrabold text-2xl text-slate-900 tracking-tight capitalize">
              {role.replace('-', ' ')} Authentication Required
            </h3>
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed max-w-md mx-auto">
              Please sign in with your credential details to access this workspace. For testing, choose the preset user profile below to skip manual inputs.
            </p>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl text-left border border-slate-100 text-xs space-y-2.5">
            <span className="block font-bold text-slate-400 uppercase tracking-widest text-[9px]">Testing credentials</span>
            
            <div className="flex justify-between">
              <span className="text-slate-505 font-medium">Profile Category:</span>
              <strong className="text-slate-800 capitalize font-bold">{role}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-505 font-medium">Demonstration Name:</span>
              <strong className="text-slate-800 font-bold">{presetName}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-505 font-medium">Email login:</span>
              <strong className="text-indigo-805 font-mono text-indigo-750">{defaultEmail}</strong>
            </div>
          </div>

          <button
            onClick={() => handleAutoLogin(defaultEmail, role)}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm py-3 rounded-xl transition-all cursor-pointer shadow-md shadow-emerald-700/10 active:scale-98 flex items-center justify-center gap-1.5"
          >
            <LogIn className="w-4 h-4" />
            <span>Click to Auto-Sign In as {presetName.split(' ').slice(-1)[0]}</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row text-slate-800 font-sans" id="applet-viewport">
      
      {/* 1. DESKTOP SIDEBAR NAVIGATION (Geometric Balance Theme) */}
      <aside className="hidden lg:flex flex-col w-72 bg-slate-900 text-white shrink-0 border-r border-slate-800" id="desktop-sidebar">
        {/* Brand Header */}
        <div 
          onClick={() => setActiveTab('home')} 
          className="p-6 border-b border-slate-800 flex items-center gap-3 cursor-pointer select-none group"
          id="sidebar-logo"
        >
          {/* Custom SVG Tree logo */}
          <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center p-1.5 border border-slate-700 group-hover:border-emerald-500 transition-colors">
            <svg viewBox="0 0 40 40" className="w-full h-full text-emerald-400 fill-current" xmlns="http://www.w3.org/2000/svg">
              <path d="M 20,4 C 20,4 27,10 24,18 C 22,23 20,24 20,29 C 20,24 18,23 16,18 C 13,10 20,4 20,4 Z M 16,16 C 14,12 11,14 11,17 C 11,20 15,19 16,16 Z M 24,16 C 26,12 29,14 29,17 C 29,20 25,19 24,16 Z" />
              <rect x="18.5" y="27" width="3" height="10" rx="1" fill="#4B5563" />
            </svg>
          </div>
          <div className="text-left font-display">
            <h1 className="font-extrabold text-white text-base tracking-tight leading-none group-hover:text-amber-400 transition-colors">
              Aarohi AIS School
            </h1>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-semibold font-sans mt-1">
              Geometric Balance
            </span>
          </div>
        </div>

        {/* Sidebar Nav Links */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
          <div className="space-y-1.5">
            <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-extrabold px-3">
              Campus Navigation
            </span>
            <nav className="space-y-1">
              {navLinks.map(link => {
                const isActive = activeTab === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => setActiveTab(link.id)}
                    className={`w-full px-3 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-3 text-xs font-semibold ${
                      isActive
                        ? 'text-amber-400 bg-slate-800 border-l-4 border-amber-400 pl-2'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <span className={isActive ? 'text-amber-400' : 'text-slate-505'}>
                      {link.icon}
                    </span>
                    <span>{link.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="space-y-1.5">
            <span className="block text-[10px] uppercase tracking-wider text-slate-505 font-extrabold px-3">
              Secure Portals
            </span>
            <div className="space-y-1">
              {portalLinks.map(portal => {
                const isActive = activeTab === portal.id;
                const isSelectedRole = currentUser?.role === portal.role;
                return (
                  <button
                    key={portal.id}
                    onClick={() => setActiveTab(portal.id)}
                    className={`w-full px-3 py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-between text-xs font-semibold ${
                      isActive
                        ? 'bg-blue-600 text-white font-bold'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <span>{portal.label}</span>
                    {isSelectedRole && (
                      <span className="w-2 h-2 rounded-full bg-emerald-400" title="Active Role" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Informational Box */}
          <div className="bg-slate-800/40 border border-slate-800 p-4 rounded-xl space-y-2 mt-4 text-xs font-normal">
            <span className="block text-amber-400 font-bold text-[10px] uppercase tracking-wider">
              Admission Office 2026-27
            </span>
            <p className="text-slate-400 leading-normal text-[11px]">
              Seats for the CBSE digital classrooms are filling fast. Register your ward today.
            </p>
            <button
              onClick={() => setActiveTab('admissions')}
              className="text-white hover:text-amber-400 text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
            >
              Learn More <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Footer info or Session Profile at bottom of sidebar */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40 text-xs">
          {currentUser ? (
            <div className="flex items-center justify-between gap-2.5">
              <div className="text-left overflow-hidden">
                <span className="block font-bold text-white truncate">{currentUser.name}</span>
                <span className="block text-[10px] uppercase text-amber-500 font-extrabold tracking-wider mt-0.5">
                  {currentUser.role} Desk
                </span>
              </div>
              <button
                onClick={logout}
                className="bg-slate-800 hover:bg-rose-950/40 hover:text-rose-400 text-slate-400 rounded-lg p-2 transition-colors border border-slate-700 cursor-pointer shrink-0"
                title="Sign out of portal"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setPersonaHubOpen(true)}
              className="w-full bg-slate-800 hover:bg-slate-705 text-white hover:text-amber-400 font-extrabold text-xs py-2.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-colors border border-slate-700"
            >
              <LogIn className="w-3.5 h-3.5 text-amber-400" />
              <span>Demo Persona Login</span>
            </button>
          )}
        </div>
      </aside>

      {/* 2. MAIN HEADER & CONTENT VIEW AREA (Sleek Grid Alignments) */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden" id="main-content-flow">
        
        {/* RESPONSIVE HEADERS FOR TABLETS / MOBILE DEVICES */}
        <header className="lg:hidden sticky top-0 z-35 bg-slate-900 border-b border-slate-800 text-white shadow-md px-4 h-16 flex items-center justify-between shrink-0" id="mobile-header">
          {/* Logo */}
          <div 
            onClick={() => setActiveTab('home')} 
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <svg viewBox="0 0 40 40" className="w-8 h-8 text-emerald-400 fill-current" xmlns="http://www.w3.org/2000/svg">
              <path d="M 20,4 C 20,4 27,10 24,18 C 22,23 20,24 20,29 C 20,24 18,23 16,18 C 13,10 20,4 20,4 Z" />
              <rect x="18.5" y="27" width="3" height="10" rx="1" fill="#4B5563" />
            </svg>
            <h1 className="font-extrabold text-white text-base tracking-tight leading-none">
              Aarohi AIS
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPersonaHubOpen(true)}
              className="bg-slate-800 hover:bg-slate-700 p-2 rounded-xl text-amber-400"
              title="Switch Persona"
            >
              <Compass className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-white cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {/* MOBILE NAVIGATION DRAWER */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-slate-900 border-t border-slate-800 overflow-hidden text-slate-205 py-4 px-4 space-y-4 shadow-xl text-xs shrink-0"
              id="mobile-drawer-portal"
            >
              <div className="space-y-1.5">
                <span className="block text-[8px] uppercase tracking-wider text-slate-500 font-bold">Main Sections</span>
                <div className="grid grid-cols-2 gap-2">
                  {navLinks.map(link => (
                    <button
                      key={link.id}
                      onClick={() => {
                        setActiveTab(link.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`p-2.5 rounded-xl text-left flex items-center gap-2 border text-xs font-semibold ${
                        activeTab === link.id
                          ? 'text-amber-400 bg-slate-805 bg-slate-800 border-amber-400/40'
                          : 'bg-slate-950/40 border-slate-800 text-slate-400'
                      }`}
                    >
                      {link.icon}
                      <span>{link.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block text-[8px] uppercase tracking-wider text-slate-500 font-bold">Secure Portals</span>
                <div className="grid grid-cols-2 gap-2">
                  {portalLinks.map(portal => (
                    <button
                      key={portal.id}
                      onClick={() => {
                        setActiveTab(portal.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`p-2.5 rounded-xl text-left flex items-center justify-between border text-xs font-semibold ${
                        activeTab === portal.id
                          ? 'bg-blue-600 border-transparent text-white'
                          : 'bg-slate-950/40 border-slate-800 text-slate-400'
                      }`}
                    >
                      <span>{portal.label}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  ))}
                </div>
              </div>

              {currentUser ? (
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between bg-slate-950/20 p-2.5 rounded-xl">
                  <div>
                    <span className="block font-bold text-white leading-none">{currentUser.name}</span>
                    <span className="block text-[9px] uppercase text-emerald-450 font-extrabold mt-1 tracking-wider">{currentUser.role} Desk</span>
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 px-3 py-1.5 rounded-lg font-bold"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setPersonaHubOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 bg-amber-500 text-slate-950 font-extrabold rounded-xl text-center"
                >
                  Demo Portals Sign In
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* TOP SUB-HEADER BAR FOR DESKTOP */}
        <header className="hidden lg:flex h-16 bg-white border-b border-slate-200 items-center justify-between px-8 shrink-0 shadow-sm" id="desktop-top-bar">
          <div className="text-left">
            <h2 className="font-display font-extrabold text-slate-900 tracking-tight text-lg">
              {activeTab === 'home' ? 'Aarohi AIS Campus Executive' : activeTab.replace('-', ' ').toUpperCase()}
            </h2>
            <p className="text-[11px] text-slate-500 font-medium">
              Registered CBSE Co-Ed Educational Systems • Standard Sync Active
            </p>
          </div>

          <div className="flex items-center gap-6">
            {/* Short announcements banner snippet */}
            <div className="bg-slate-50 border border-slate-150 px-3 py-1.5 rounded-xl text-xs flex items-center gap-2 max-w-sm">
              <span className="flex h-2 w-2 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <p className="text-[11px] text-slate-600 font-medium truncate">
                Admissions open for grade Nursery to XII. Schedule campus tour.
              </p>
            </div>

            {/* Quick switcher badge */}
            <button
              onClick={() => setPersonaHubOpen(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-sm transition-all active:scale-98"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Change Portal Role</span>
            </button>
          </div>
        </header>

        {/* CORE APP VIEWPORT */}
        <main className="flex-grow overflow-y-auto" id="primary-applet-stage">
          <div className="max-w-7xl mx-auto p-4 md:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25, cubicBezier: [0.16, 1, 0.3, 1] }}
                className="w-full"
              >
                {renderActiveScreen()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        {/* FOOTER SECTION */}
        <footer className="bg-slate-900 text-slate-400 py-12 px-6 md:px-12 border-t border-slate-950 text-xs font-normal shrink-0" id="main-footer">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Brand block */}
            <div className="space-y-3.5 text-left">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold p-1">
                  <svg viewBox="0 0 40 40" className="w-full h-full fill-current" xmlns="http://www.w3.org/2000/svg">
                    <path d="M 20,4 C 20,4 27,10 24,18 C 22,23 20,24 20,29 C 20,24 18,23 16,18 C 13,10 20,4 20,4 Z" />
                    <rect x="18.5" y="27" width="3" height="10" rx="1" />
                  </svg>
                </div>
                <h2 className="font-black text-white text-base tracking-tight font-display">AAROHI AIS SCHOOL</h2>
              </div>
              <p className="text-slate-400 leading-relaxed text-[11.5px] max-w-sm">
                Empowering young minds. Safe and structured CBSE co-educational environment outfitted with premium robotics labs and sports academies.
              </p>
            </div>

            {/* Quick Jumps */}
            <div className="space-y-2.5 text-left">
              <span className="block text-[10px] uppercase tracking-widest text-[#E74C3C] font-extrabold">Academic Office</span>
              <div className="grid grid-cols-2 gap-2 text-slate-400 font-medium">
                <button onClick={() => setActiveTab('facilities')} className="hover:text-white transition-colors text-left cursor-pointer text-xs">Facilities List</button>
                <button onClick={() => setActiveTab('admissions')} className="hover:text-white transition-colors text-left cursor-pointer text-xs">Admissions Portal</button>
                <button onClick={() => setActiveTab('circulars')} className="hover:text-white transition-colors text-left cursor-pointer text-xs">Notice Board</button>
                <button onClick={() => setActiveTab('gallery')} className="hover:text-white transition-colors text-left cursor-pointer text-xs">Media Records</button>
                <button onClick={() => setActiveTab('contact')} className="hover:text-white transition-colors text-left cursor-pointer text-xs">Map & Office</button>
              </div>
            </div>

            {/* Demonstration sandbox details */}
            <div className="space-y-2.5 text-left">
              <span className="block text-[10px] uppercase tracking-widest text-[#2ECC71] font-extrabold">System Sandbox</span>
              <p className="text-slate-400 leading-normal text-[11px]">
                Built using state synchronizations inside client browsers. Notice bulletins, admissions approvals and paid fee records replicate immediately over corresponding credentials.
              </p>
              <div className="text-[10px] text-slate-500">
                © 2026 Aarohi AIS School. Affiliated CBSE Boards Standard.
              </div>
            </div>

          </div>
        </footer>

      </div>

      {/* 3. DEMO PORTALS PERSISTENT RE-ROUTE TRIGGER MODAL */}
      <AnimatePresence>
        {personaHubOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPersonaHubOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
              id="persona-modal-backdrop"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl shadow-2xl max-w-lg w-full relative overflow-hidden z-10 p-6 md:p-8 space-y-6"
              id="persona-modal-panel"
            >
              <button
                onClick={() => setPersonaHubOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-650 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center">
                <div className="mx-auto w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-3 border border-indigo-100">
                  <Compass className="w-6 h-6 animate-spin-slow text-blue-600" />
                </div>
                <h4 className="font-extrabold text-xl font-display text-slate-900">AIS Demo Persona Gateway</h4>
                <p className="text-slate-500 text-xs mt-1">Select any sandbox profile to test immediate real-time role synchronization details.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-left">
                {/* student */}
                <div 
                  onClick={() => {
                    handleAutoLogin('aanya@aarohi.edu', 'student');
                    setPersonaHubOpen(false);
                  }}
                  className="p-4 bg-slate-50 hover:bg-blue-50 border border-slate-205 hover:border-blue-400 rounded-2xl cursor-pointer group transition-all"
                >
                  <span className="block text-[8px] uppercase tracking-widest text-blue-600 font-extrabold">Student Desk</span>
                  <strong className="block text-slate-900 font-extrabold text-sm mt-1 leading-none">Aanya Sharma</strong>
                  <span className="block text-slate-500 text-[10px] mt-2 leading-relaxed">Grade VIII student. Check scheduled lectures, verify timetables and code homework.</span>
                </div>

                {/* parent */}
                <div 
                  onClick={() => {
                    handleAutoLogin('parent@gmail.com', 'parent');
                    setPersonaHubOpen(false);
                  }}
                  className="p-4 bg-slate-50 hover:bg-amber-50 border border-slate-205 hover:border-amber-400 rounded-2xl cursor-pointer group transition-all"
                >
                  <span className="block text-[8px] uppercase tracking-widest text-amber-600 font-extrabold">Parent Desk</span>
                  <strong className="block text-slate-900 font-extrabold text-sm mt-1 leading-none">Mr. Amit Sharma</strong>
                  <span className="block text-slate-500 text-[10px] mt-2 leading-relaxed">View school notifications, download paid tuition invoices, and monitor grades.</span>
                </div>

                {/* teacher */}
                <div 
                  onClick={() => {
                    handleAutoLogin('rajesh.kumar@aarohi.edu', 'teacher');
                    setPersonaHubOpen(false);
                  }}
                  className="p-4 bg-slate-50 hover:bg-emerald-50 border border-slate-205 hover:border-emerald-400 rounded-2xl cursor-pointer group transition-all"
                >
                  <span className="block text-[8px] uppercase tracking-widest text-emerald-700 font-extrabold">Teacher Desk</span>
                  <strong className="block text-slate-900 font-extrabold text-sm mt-1 leading-none">Mr. Rajesh Kumar</strong>
                  <span className="block text-slate-500 text-[10px] mt-2 leading-relaxed">Post digital class announcements, record pupil attendances, and submit grading.</span>
                </div>

                {/* admin */}
                <div 
                  onClick={() => {
                    handleAutoLogin('admin@aarohi.edu', 'admin');
                    setPersonaHubOpen(false);
                  }}
                  className="p-4 bg-slate-50 hover:bg-rose-50 border border-slate-205 hover:border-rose-400 rounded-2xl cursor-pointer group transition-all"
                >
                  <span className="block text-[8px] uppercase tracking-widest text-rose-600 font-extrabold">Principal Desk</span>
                  <strong className="block text-slate-900 font-extrabold text-sm mt-1 leading-none">Mrs. Shweta Shah</strong>
                  <span className="block text-slate-500 text-[10px] mt-2 leading-relaxed">Authorize new admissions, publish emergency circulars, track campus statistics.</span>
                </div>
              </div>

              {currentUser && (
                <div className="pt-3 border-t border-slate-100 flex justify-between items-center bg-slate-100 p-3 rounded-xl text-xs">
                  <div>
                    <span className="text-slate-400 text-[9px] uppercase font-bold text-left block">Active Session</span>
                    <span className="font-extrabold text-slate-800 text-left block">{currentUser.name}</span>
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setPersonaHubOpen(false);
                    }}
                    className="bg-rose-100 text-rose-700 font-bold hover:bg-rose-200 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Clear Session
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

export default function App() {
  return (
    <SchoolProvider>
      <SchoolManagementApp />
    </SchoolProvider>
  );
}
