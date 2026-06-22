import React, { useState, useEffect } from 'react';
import { useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import WorkerCard from './components/WorkerCard';
import WorkerDetailsModal from './components/WorkerDetailsModal';
import VoiceSearch from './components/VoiceSearch';
import AICostEstimator from './components/AICostEstimator';
import AISmartAssistant from './components/AISmartAssistant';
import BookingTracker from './components/BookingTracker';
import AdminPanel from './components/AdminPanel';
import WorkerRegisterPage from './components/WorkerRegisterPage';
import EmergencySection from './components/EmergencySection';

import { 
  Search, 
  MapPin, 
  SlidersHorizontal, 
  Sparkles, 
  BrainCircuit, 
  Calculator, 
  CalendarRange, 
  Wrench, 
  CheckCircle2, 
  Activity,
  Star,
  Users,
  Mic,
  Clock,
  Droplet,
  Zap,
  Key,
  Hammer
} from 'lucide-react';
import { CATEGORIES, LOCATIONS } from './data/mockData';

export default function App() {
  const { currentUser, workers, bookings, toggleWorkerAvailability } = useApp();

  // Modals visibility
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [selectedWorker, setSelectedWorker] = useState(null);

  // Client Dashboard Tabs: 'find' | 'ai_assistant' | 'estimator' | 'bookings'
  const [activeTab, setActiveTab] = useState('find');

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  
  // Toggle states
  const [showVoiceSearch, setShowVoiceSearch] = useState(false);

  // Auto-fill states from Cost Estimator
  const [prefilledCost, setPrefilledCost] = useState(null);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedLocation('all');
    setOnlyAvailable(false);
  };

  const handleVoiceMatch = (categoryCode, spokenText) => {
    if (categoryCode) {
      setSelectedCategory(categoryCode);
      setActiveTab('find');
      setSearchQuery(spokenText);
    } else {
      setSearchQuery(spokenText);
    }
  };

  const handleBookWithEstimate = (categoryCode, estimatedTotal) => {
    setSelectedCategory(categoryCode);
    setPrefilledCost(estimatedTotal);
    setActiveTab('find');

    // Find the first verified worker in this category to recommend
    const matchedWorker = workers.find(w => w.category === categoryCode && w.verified && w.availabilityStatus === 'available') 
      || workers.find(w => w.category === categoryCode);
    
    if (matchedWorker) {
      setSelectedWorker(matchedWorker);
      setIsDetailsOpen(true);
    }
  };

  const filteredWorkers = workers.filter(worker => {
    if (!worker.verified && currentUser?.role !== 'admin') return false;

    const matchesSearch = searchQuery.trim() === '' || 
      worker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      worker.about.toLowerCase().includes(searchQuery.toLowerCase()) ||
      worker.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'all' || worker.category === selectedCategory;
    const matchesLocation = selectedLocation === 'all' || worker.location === selectedLocation;
    const matchesAvailability = !onlyAvailable || worker.availabilityStatus === 'available';

    return matchesSearch && matchesCategory && matchesLocation && matchesAvailability;
  });

  // Calculate worker statistics
  const workerProfile = workers.find(w => w.id === currentUser?.id);
  const workerBookings = bookings.filter(b => b.workerId === currentUser?.id);
  const completedJobs = workerBookings.filter(b => b.status === 'completed').length;
  const activeJobs = workerBookings.filter(b => b.status === 'approved' || b.status === 'in_progress').length;

  return (
    <div className="min-h-screen flex flex-col relative z-0">
      
      {/* Aurora visual gradient lights in background */}
      <div className="absolute top-[10%] left-[20%] w-[40vw] h-[40vh] bg-gradient-to-tr from-cyan-500/5 to-indigo-500/0 rounded-full blur-[120px] pointer-events-none animate-aurora z-[-2]" />
      <div className="absolute bottom-[20%] right-[10%] w-[35vw] h-[35vh] bg-gradient-to-tr from-emerald-500/5 to-teal-500/0 rounded-full blur-[100px] pointer-events-none animate-aurora z-[-2]" style={{ animationDelay: '5s' }} />

      {/* Navigation header */}
      <Navbar 
        onOpenAuth={() => setIsAuthOpen(true)} 
        onOpenRegister={() => setActiveTab('register')}
      />

      {/* Main Content Area */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 relative">
        
        {/* ========================================================================= */}
        {/* Worker Registration Page View                                             */}
        {/* ========================================================================= */}
        {activeTab === 'register' && (
          <WorkerRegisterPage onBackToHome={() => setActiveTab('find')} />
        )}

        {/* ========================================================================= */}
        {/* 1. ADMINISTRATOR CONTEXT                                                  */}
        {/* ========================================================================= */}
        {activeTab !== 'register' && currentUser?.role === 'admin' && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-2xl">
              <div>
                <h1 className="text-xl font-black text-white flex items-center gap-2 tracking-wide uppercase">
                  🛡️ Admin Control Desk
                </h1>
                <p className="text-xs text-slate-500 font-semibold uppercase">
                  Verify coordinates, review credentials, and monitor platform logs.
                </p>
              </div>
            </div>
            <AdminPanel />
          </div>
        )}

        {/* ========================================================================= */}
        {/* 2. WORKER CONTEXT                                                         */}
        {/* ========================================================================= */}
        {activeTab !== 'register' && currentUser?.role === 'worker' && (
          <div className="space-y-6">
            
            {/* Top welcome board */}
            <div className="rounded-3xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl">
              <div className="flex gap-4 items-center">
                <img 
                  src={currentUser.avatar} 
                  alt={currentUser.name} 
                  className="h-14 w-14 rounded-2xl object-cover border border-cyan-500/20 shadow-cyan-glow"
                />
                <div>
                  <h1 className="text-xl font-black text-white tracking-wide">Welcome, {currentUser.name}!</h1>
                  <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-0.5 text-[9px] font-extrabold text-cyan-400 mt-1 uppercase">
                    ✓ Verified Standby Specialist
                  </span>
                </div>
              </div>

              {/* Quick Status Control */}
              <div className="rounded-2xl border border-white/5 bg-navy-950/40 p-4 flex items-center gap-4 shadow-inner">
                <div>
                  <span className="block text-[9px] text-slate-500 uppercase font-extrabold tracking-wider">Availability Toggle</span>
                  <span className="text-xs font-bold text-slate-350">Set your live network state</span>
                </div>
                <select
                  value={workerProfile?.availabilityStatus || 'available'}
                  onChange={(e) => toggleWorkerAvailability(currentUser.id, e.target.value)}
                  className="bg-navy-900 border border-white/5 rounded-xl px-3 py-2 text-xs font-bold text-slate-300 focus:outline-none focus:border-cyan-500"
                >
                  <option value="available">🟢 Available</option>
                  <option value="busy">🟡 Busy on Job</option>
                  <option value="offline">⚪ Offline</option>
                </select>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-2xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-4.5 space-y-1 shadow-xl text-center">
                <span className="block text-[9px] text-slate-500 uppercase font-bold tracking-wider">Completed Jobs</span>
                <span className="text-2xl font-black text-white">{completedJobs}</span>
              </div>
              <div className="rounded-2xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-4.5 space-y-1 shadow-xl text-center">
                <span className="block text-[9px] text-slate-500 uppercase font-bold tracking-wider">Active Bookings</span>
                <span className="text-2xl font-black text-amber-500">{activeJobs}</span>
              </div>
              <div className="rounded-2xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-4.5 space-y-1 shadow-xl text-center">
                <span className="block text-[9px] text-slate-500 uppercase font-bold tracking-wider">Satisfactory rating</span>
                <span className="text-2xl font-black text-cyan-400 flex items-center justify-center gap-1">
                  ★ {workerProfile?.rating || '5.0'}
                </span>
              </div>
            </div>

            {/* Jobs list tracking */}
            <div className="rounded-3xl border border-white/5 bg-navy-900/20 p-6 shadow-2xl">
              <BookingTracker />
            </div>

          </div>
        )}

        {/* ========================================================================= */}
        {/* 3. CUSTOMER / VISITORS CONTEXT                                            */}
        {/* ========================================================================= */}
        {activeTab !== 'register' && (currentUser?.role === 'user' || !currentUser) && (
          <div className="space-y-8">
            
            {/* SaaS Startup Hero Header Board */}
            <div className="text-center space-y-4 max-w-3xl mx-auto py-10 relative">
              {/* Floating Claymorphic Background Beacons for Visual depth */}
              <div className="hidden lg:block absolute -top-4 -left-16 h-12 w-12 clay-indicator-cyan flex items-center justify-center text-navy-950 shadow-cyan-glow animate-float-slow">
                <Wrench className="h-5 w-5" />
              </div>
              <div className="hidden lg:block absolute top-12 -right-16 h-12 w-12 clay-indicator-amber flex items-center justify-center text-navy-950 shadow-amber-glow animate-float-fast" style={{ animationDelay: '1.5s' }}>
                <Zap className="h-5 w-5" />
              </div>
              <div className="hidden lg:block absolute bottom-4 -left-12 h-10 w-10 clay-indicator-red flex items-center justify-center text-navy-950 shadow-red-glow animate-float-slow" style={{ animationDelay: '3s' }}>
                <Droplet className="h-4.5 w-4.5" />
              </div>
              
              <span className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 px-3.5 py-1.5 text-[10px] font-black text-cyan-400 uppercase tracking-widest shadow-cyan-glow">
                <Sparkles className="h-3.5 w-3.5" /> Next-Generation Utility Booking
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-[1.08]">
                Find Trusted Local <br />
                <span className="text-gradient-cyan-emerald text-glow-cyan">Skilled Standby Workers</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-450 max-w-2xl mx-auto leading-relaxed font-normal">
                Coordinate with validated plumbers, electricians, mechanics, and household assistants. Guided by intelligent Telugu vocal search & automated cost estimations.
              </p>
            </div>

            {/* Neumorphic Navigation Tabs Bar */}
            <div className="flex bg-navy-950 p-1.5 rounded-2xl border border-white/5 max-w-2xl mx-auto justify-center shadow-neumorphic-pressed">
              {[
                { id: 'find', label: 'Find Workers', icon: Wrench },
                { id: 'ai_assistant', label: 'AI Match Assistant', icon: BrainCircuit },
                { id: 'estimator', label: 'Price Estimator', icon: Calculator },
                { id: 'bookings', label: 'My Bookings', icon: CalendarRange }
              ].map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold transition-all rounded-xl ${
                      isActive 
                        ? 'bg-navy-900 text-cyan-400 shadow-neumorphic-button' 
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB CONTENTS */}
            
            {/* TAB 1: FIND PROFESSIONAL */}
            {activeTab === 'find' && (
              <div className="space-y-8 animate-float-fast" style={{ animationIterationCount: 1, animationDuration: '0.4s' }}>
                
                {/* Emergency SOS Service Section */}
                <EmergencySection />

                {/* Statistics Highlights Panel */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-1">
                  <div className="rounded-2xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-4.5 space-y-1.5 hover:border-cyan-500/20 hover:shadow-cyan-glow transition-all duration-300 shadow-lg group">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider leading-none">Completed Jobs</span>
                      <div className="clay-indicator-cyan h-6 w-6 flex items-center justify-center">
                        <CheckCircle2 className="h-3.5 w-3.5 text-navy-950" />
                      </div>
                    </div>
                    <span className="text-lg font-black text-white block">5,000+ Bookings</span>
                    <span className="text-[9px] text-slate-500 block leading-tight font-normal">Seamless utility dispatches</span>
                  </div>
                  
                  <div className="rounded-2xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-4.5 space-y-1.5 hover:border-cyan-500/20 hover:shadow-cyan-glow transition-all duration-300 shadow-lg group">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider leading-none">Specialist Roster</span>
                      <div className="clay-indicator-cyan h-6 w-6 flex items-center justify-center">
                        <Wrench className="h-3.5 w-3.5 text-navy-950" />
                      </div>
                    </div>
                    <span className="text-lg font-black text-white block">150+ Standby</span>
                    <span className="text-[9px] text-slate-500 block leading-tight font-normal">Verified and background checked</span>
                  </div>

                  <div className="rounded-2xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-4.5 space-y-1.5 hover:border-cyan-500/20 hover:shadow-cyan-glow transition-all duration-300 shadow-lg group">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider leading-none">Client Reviews</span>
                      <div className="clay-indicator-amber h-6 w-6 flex items-center justify-center">
                        <Star className="h-3.5 w-3.5 text-navy-950" />
                      </div>
                    </div>
                    <span className="text-lg font-black text-white block">4.9★ Average</span>
                    <span className="text-[9px] text-slate-500 block leading-tight font-normal">Rated by Hyderabad coordinates</span>
                  </div>

                  <div className="rounded-2xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-4.5 space-y-1.5 hover:border-cyan-500/20 hover:shadow-cyan-glow transition-all duration-300 shadow-lg group">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider leading-none">SOS Response</span>
                      <div className="clay-indicator-red h-6 w-6 flex items-center justify-center">
                        <Clock className="h-3.5 w-3.5 text-navy-950" />
                      </div>
                    </div>
                    <span className="text-lg font-black text-white block">20 Minutes</span>
                    <span className="text-[9px] text-slate-500 block leading-tight font-normal">standby emergency arrival</span>
                  </div>
                </div>

                {/* Glass Search Console panel */}
                <div className="rounded-3xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-5 sm:p-6 space-y-4 shadow-2xl">
                  
                  {/* Grid search input row */}
                  <div className="flex flex-col md:flex-row gap-3">
                    
                    {/* Text query input */}
                    <div className="relative flex-1">
                      <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-500" />
                      <input 
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search coordinates by name, skill category, or keyword..."
                        className="w-full neumorphic-input pl-10.5 text-xs shadow-neumorphic-pressed"
                      />
                    </div>

                    {/* Location drop box */}
                    <div className="relative md:w-60">
                      <MapPin className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-500" />
                      <select
                        value={selectedLocation}
                        onChange={(e) => setSelectedLocation(e.target.value)}
                        className="w-full neumorphic-input pl-10.5 text-xs appearance-none"
                      >
                        <option value="all">📍 All Locations</option>
                        {LOCATIONS.map(loc => (
                          <option key={loc} value={loc}>{loc}</option>
                        ))}
                      </select>
                    </div>

                    {/* Action buttons */}
                    <div className="flex gap-2.5">
                      {/* Telugu Voice assistant toggle */}
                      <button
                        type="button"
                        onClick={() => setShowVoiceSearch(!showVoiceSearch)}
                        className={`rounded-xl border px-4 py-2.5 text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                          showVoiceSearch 
                            ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400 shadow-cyan-glow' 
                            : 'border-white/5 bg-navy-950/40 text-slate-400 hover:bg-navy-800'
                        }`}
                      >
                        <Mic className="h-4.5 w-4.5 animate-pulse" />
                        <span>Telugu Assistant</span>
                      </button>

                      {/* Reset filters */}
                      {(searchQuery || selectedCategory !== 'all' || selectedLocation !== 'all' || onlyAvailable) && (
                        <button
                          type="button"
                          onClick={handleResetFilters}
                          className="rounded-xl border border-white/5 bg-navy-950/40 hover:bg-navy-900 px-3.5 text-xs font-bold text-slate-400 hover:text-slate-200 transition-all"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Availability check and filters */}
                  <div className="flex items-center justify-between border-t border-white/5 pt-3.5">
                    <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-400 font-medium">
                      <input 
                        type="checkbox" 
                        checked={onlyAvailable}
                        onChange={(e) => setOnlyAvailable(e.target.checked)}
                        className="rounded border-white/5 bg-navy-950 text-cyan-500 focus:ring-cyan-500 h-4 w-4 shadow-inner"
                      />
                      <span>Show Active Standby Technicians Only</span>
                    </label>

                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                      {filteredWorkers.length} Matches Found
                    </span>
                  </div>

                  {/* Voice search overlay component */}
                  {showVoiceSearch && (
                    <div className="pt-2.5 border-t border-white/5">
                      <VoiceSearch onSearchMatch={handleVoiceMatch} />
                    </div>
                  )}

                </div>

                {/* Categories neomorphic filters list */}
                <div className="space-y-3">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Browse categories</span>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      onClick={() => setSelectedCategory('all')}
                      className={selectedCategory === 'all' ? 'neumorphic-filter-btn-active' : 'neumorphic-filter-btn'}
                    >
                      All Services
                    </button>
                    {CATEGORIES.map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={selectedCategory === cat.id ? 'neumorphic-filter-btn-active' : 'neumorphic-filter-btn'}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Workers profiles grid */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                      <SlidersHorizontal className="h-4 w-4 text-cyan-450" /> Standby technician profiles
                    </h3>
                  </div>

                  {filteredWorkers.length === 0 ? (
                    <div className="rounded-3xl border border-white/5 bg-navy-900/35 p-12 text-center text-slate-500 space-y-2.5 shadow-inner">
                      <p className="text-xs font-semibold">No standby worker coordinates match your filters.</p>
                      <button 
                        onClick={handleResetFilters}
                        className="text-xs text-cyan-400 hover:text-cyan-300 font-bold underline"
                      >
                        Reset Search Parameters
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredWorkers.map(worker => (
                        <WorkerCard 
                          key={worker.id}
                          worker={worker}
                          onViewDetails={(w) => {
                            setSelectedWorker(w);
                            setIsDetailsOpen(true);
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* How It Works Guide Section */}
                <div className="rounded-3xl border border-white/5 bg-navy-900/25 backdrop-blur-xl p-6 sm:p-8 space-y-6 shadow-xl">
                  <div className="text-center max-w-lg mx-auto space-y-1.5">
                    <span className="text-[9px] font-bold text-cyan-455 uppercase tracking-widest block">4-step guide</span>
                    <h3 className="text-xl sm:text-2xl font-black text-white">How Skilled Worker Connect Works</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
                    <div className="space-y-2.5 relative group bg-navy-950/20 border border-white/5 hover:border-cyan-500/20 hover:shadow-cyan-glow rounded-2xl p-4 transition-all duration-300 shadow-md">
                      <div className="clay-indicator-cyan h-7 w-7 flex items-center justify-center font-bold text-navy-950 text-xs">
                        1
                      </div>
                      <h4 className="text-xs font-bold text-slate-200 group-hover:text-white transition-colors">Identify the Problem</h4>
                      <p className="text-[10px] text-slate-450 leading-normal font-normal">
                        Select a category, write standard query details, or use the Telugu voice assistant to instantly parse your requirements.
                      </p>
                    </div>

                    <div className="space-y-2.5 relative group bg-navy-950/20 border border-white/5 hover:border-cyan-500/20 hover:shadow-cyan-glow rounded-2xl p-4 transition-all duration-300 shadow-md">
                      <div className="clay-indicator-cyan h-7 w-7 flex items-center justify-center font-bold text-navy-950 text-xs">
                        2
                      </div>
                      <h4 className="text-xs font-bold text-slate-200 group-hover:text-white transition-colors">Compare Standby Experts</h4>
                      <p className="text-[10px] text-slate-450 leading-normal font-normal">
                        Inspect ratings reviews, location coordinates, experience years, and custom service cost cards.
                      </p>
                    </div>

                    <div className="space-y-2.5 relative group bg-navy-950/20 border border-white/5 hover:border-cyan-500/20 hover:shadow-cyan-glow rounded-2xl p-4 transition-all duration-300 shadow-md">
                      <div className="clay-indicator-cyan h-7 w-7 flex items-center justify-center font-bold text-navy-950 text-xs">
                        3
                      </div>
                      <h4 className="text-xs font-bold text-slate-200 group-hover:text-white transition-colors">SOS Dispatch or Booking</h4>
                      <p className="text-[10px] text-slate-450 leading-normal font-normal">
                        Trigger emergency SOS for 20-minute dispatches or schedule appointments prefilled with AI quotes.
                      </p>
                    </div>

                    <div className="space-y-2.5 relative group bg-navy-950/20 border border-white/5 hover:border-cyan-500/20 hover:shadow-cyan-glow rounded-2xl p-4 transition-all duration-300 shadow-md">
                      <div className="clay-indicator-cyan h-7 w-7 flex items-center justify-center font-bold text-navy-950 text-xs">
                        4
                      </div>
                      <h4 className="text-xs font-bold text-slate-200 group-hover:text-white transition-colors">Confirm & Rate Job</h4>
                      <p className="text-[10px] text-slate-450 leading-normal font-normal">
                        Track progress step-by-step. Get phone contact numbers, complete billing, and write reviews to build local trust.
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 2: AI MATCH RECOMMANDATION */}
            {activeTab === 'ai_assistant' && (
              <div className="max-w-3xl mx-auto">
                <AISmartAssistant 
                  onSelectWorker={(worker) => {
                    setSelectedWorker(worker);
                    setIsDetailsOpen(true);
                  }} 
                />
              </div>
            )}

            {/* TAB 3: COST ESTIMATOR */}
            {activeTab === 'estimator' && (
              <div className="max-w-4xl mx-auto">
                <AICostEstimator onBookWithEstimate={handleBookWithEstimate} />
              </div>
            )}

            {/* TAB 4: MY BOOKINGS */}
            {activeTab === 'bookings' && (
              <div className="max-w-3xl mx-auto rounded-3xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-6 shadow-2xl">
                <BookingTracker />
              </div>
            )}

          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-navy-950 py-8 text-center text-xs text-slate-600 leading-normal mt-auto relative z-10">
        <p className="max-w-md mx-auto px-4 font-normal">
          🛠️ <strong>Skilled Worker Connect</strong> - A responsive digital bridge linking verified, local craftspeople with residential and commercial properties.
        </p>
        <span className="block mt-2 font-mono text-[10px]">© 2026 Skilled Worker Connect. All rights reserved.</span>
      </footer>

      {/* Common Modals */}
      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
      />

      <WorkerDetailsModal
        isOpen={isDetailsOpen}
        worker={selectedWorker}
        onClose={() => {
          setIsDetailsOpen(false);
          setPrefilledCost(null);
        }}
        onOpenAuth={() => {
          setIsDetailsOpen(false);
          setIsAuthOpen(true);
        }}
      />

    </div>
  );
}
