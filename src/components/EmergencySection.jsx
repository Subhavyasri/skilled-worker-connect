import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, Droplet, Zap, Wrench, Key, 
  MapPin, Phone, Loader, Navigation, CheckCircle, XCircle 
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const EMERGENCY_TYPES = [
  { id: 'water', label: 'Burst Pipe', category: 'plumber', icon: Droplet, clayClass: 'clay-indicator-cyan' },
  { id: 'outage', label: 'Power Outage', category: 'electrician', icon: Zap, clayClass: 'clay-indicator-amber' },
  { id: 'lockout', label: 'Home Lockout', category: 'carpenter', icon: Key, clayClass: 'clay-indicator-cyan' },
  { id: 'breakdown', label: 'Breakdown', category: 'mechanic', icon: Wrench, clayClass: 'clay-indicator-red' }
];

export default function EmergencySection() {
  const { workers, addNotification } = useApp();
  
  const [selectedEmergency, setSelectedEmergency] = useState('water');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  
  // Tracking simulation states
  const [isDispatching, setIsDispatching] = useState(false);
  const [dispatchPhase, setDispatchPhase] = useState(0); // 0: Idle, 1: Searching, 2: Found, 3: En Route
  const [dispatchedWorker, setDispatchedWorker] = useState(null);
  const [eta, setEta] = useState(15);

  useEffect(() => {
    let timer1, timer2;
    if (isDispatching && dispatchPhase === 1) {
      // Phase 1: Search mock workers in category
      timer1 = setTimeout(() => {
        const emergencyConfig = EMERGENCY_TYPES.find(e => e.id === selectedEmergency);
        const matchedWorker = workers.find(
          w => w.category === emergencyConfig?.category && w.verified && w.availabilityStatus === 'available'
        ) || workers.find(w => w.category === emergencyConfig?.category);

        setDispatchedWorker(matchedWorker || {
          name: 'Emergency SOS Responder',
          phone: '9988776655',
          rating: 4.9,
          profilePhoto: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80'
        });
        setDispatchPhase(2);
        
        // Notify
        addNotification(`Emergency Dispatch accepted by responder!`);
      }, 2500);
    }

    if (isDispatching && dispatchPhase === 2) {
      // Phase 2: Dispatch and countdown
      timer2 = setTimeout(() => {
        setDispatchPhase(3);
        setEta(Math.floor(Math.random() * 8) + 8); // Random 8-15 mins
      }, 2000);
    }

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [isDispatching, dispatchPhase, selectedEmergency, workers]);

  const handleLaunchSOS = (e) => {
    e.preventDefault();
    if (!address.trim() || !phone.trim()) return;
    setIsDispatching(true);
    setDispatchPhase(1);
    addNotification(`SOS Signals launched. Routing nearest emergency dispatch team...`);
  };

  const handleCancelSOS = () => {
    setIsDispatching(false);
    setDispatchPhase(0);
    setDispatchedWorker(null);
    addNotification(`Emergency SOS request was cancelled.`);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-red-500/20 bg-navy-900/40 backdrop-blur-xl p-6 shadow-2xl">
      
      {/* Background pulsing glows */}
      <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-red-500/5 blur-3xl animate-pulse-glow" />

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-center">
        
        {/* Banner Details */}
        <div className="lg:col-span-2 space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 border border-red-500/30 px-3.5 py-1.5 text-[10px] font-black text-red-400 uppercase tracking-widest animate-pulse-subtle">
            <AlertTriangle className="h-4 w-4" /> SOS PRIORITY DISPATCH
          </div>
          
          <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
            Urgent Crisis? Get Help in <span className="text-red-400 text-glow-cyan">20 Minutes</span>
          </h2>
          
          <p className="text-xs text-slate-400 leading-relaxed font-normal">
            Standby utility engineers ready for immediate dispatch. Leakages, electrical blackouts, lockouts, or vehicle breakdowns are dispatched instantly.
          </p>
        </div>

        {/* SOS Form Panel */}
        <form onSubmit={handleLaunchSOS} className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-navy-950/40 p-5 rounded-2xl border border-white/5">
          
          {/* Emergency type selector list */}
          <div className="sm:col-span-2 space-y-2">
            <label className="block text-xs font-bold text-slate-400">1. Select Emergency Type</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {EMERGENCY_TYPES.map(type => {
                const Icon = type.icon;
                const isSelected = selectedEmergency === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelectedEmergency(type.id)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all text-center ${
                      isSelected
                        ? `border-red-500 bg-red-500/5 text-red-400 font-bold ${type.clayClass} text-slate-950`
                        : 'border-white/5 bg-navy-900/50 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Icon className={`h-5 w-5 mb-1.5 shrink-0 ${isSelected ? 'text-slate-950' : 'text-slate-400'}`} />
                    <span className="text-[10px] leading-tight block font-bold">{type.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Location / Address */}
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1.5">2. Service Location</label>
            <div className="relative">
              <MapPin className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. Gachibowli High Street"
                className="w-full neumorphic-input pl-10 text-xs"
              />
            </div>
          </div>

          {/* Contact number */}
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1.5">3. Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 9876543210"
                className="w-full neumorphic-input pl-10 text-xs"
              />
            </div>
          </div>

          {/* Action SOS trigger button */}
          <div className="sm:col-span-2 pt-2">
            <button
              type="submit"
              className="w-full clay-btn-red py-3 text-xs font-black text-white uppercase tracking-wider shadow-red-glow flex items-center justify-center gap-1.5"
            >
              <AlertTriangle className="h-4.5 w-4.5" /> Dispatch Standby SOS Technician
            </button>
          </div>

        </form>

      </div>

      {/* DYNAMIC DISPATCH OVERLAY SCREEN */}
      {isDispatching && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/85 backdrop-blur-md">
          <div className="w-full max-w-md overflow-hidden rounded-3xl border border-red-500/20 bg-navy-900 shadow-2xl p-6 space-y-6">
            
            {/* Header alert */}
            <div className="text-center space-y-2">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10 text-red-500 animate-ping">
                <AlertTriangle className="h-7 w-7 animate-pulse-glow" />
              </div>
              <h3 className="text-lg font-black text-white tracking-wide">EmergencySOS Dispatched</h3>
              <p className="text-[11px] text-slate-400 font-normal">standby coords locked. connecting cell connection...</p>
            </div>

            {/* Stepper phases */}
            <div className="space-y-4 rounded-2xl bg-navy-950/50 border border-white/5 p-4">
              
              {/* Phase 1: Search */}
              <div className="flex gap-3 items-center text-xs">
                {dispatchPhase === 1 ? (
                  <Loader className="h-4.5 w-4.5 text-red-400 animate-spin shrink-0" />
                ) : (
                  <CheckCircle className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                )}
                <span className={dispatchPhase === 1 ? 'text-white font-bold' : 'text-slate-500 font-medium'}>
                  Querying standby roster in category...
                </span>
              </div>

              {/* Phase 2: Found */}
              {dispatchPhase >= 2 && (
                <div className="flex gap-3 items-center text-xs">
                  {dispatchPhase === 2 ? (
                    <Loader className="h-4.5 w-4.5 text-red-400 animate-spin shrink-0" />
                  ) : (
                    <CheckCircle className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                  )}
                  <span className={dispatchPhase === 2 ? 'text-white font-bold' : 'text-slate-500 font-medium'}>
                    Standby engineer locked: <strong className="text-slate-200">{dispatchedWorker?.name}</strong>
                  </span>
                </div>
              )}

              {/* Phase 3: En route */}
              {dispatchPhase >= 3 && (
                <div className="space-y-3.5 pt-1">
                  <div className="flex gap-3 items-center text-xs">
                    <Navigation className="h-4.5 w-4.5 text-red-400 animate-bounce shrink-0" />
                    <span className="text-white font-bold">
                      Technician dispatched! ETA: <span className="text-red-400 font-black">{eta} mins</span>
                    </span>
                  </div>

                  {/* Interactive simulated mini map */}
                  <div className="relative h-28 w-full rounded-xl bg-navy-950 border border-white/5 overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
                    <div className="absolute h-0.5 w-full bg-slate-800/40 z-0 top-1/2" />
                    <div className="absolute w-0.5 h-full bg-slate-800/40 z-0 left-1/3" />
                    
                    {/* Target house point */}
                    <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                      <div className="h-3 w-3 rounded-full bg-emerald-500 animate-ping" />
                      <div className="h-2 w-2 rounded-full bg-emerald-400 border border-navy-950" />
                      <span className="text-[8px] font-bold text-emerald-400 bg-navy-950/80 px-1 rounded mt-0.5">My Home</span>
                    </div>

                    {/* Approaching worker point */}
                    <div className="absolute top-1/3 right-1/4 z-10 animate-float-slow flex flex-col items-center">
                      <div className="h-3.5 w-3.5 rounded-full bg-red-500 flex items-center justify-center text-white ring-2 ring-red-500/20">
                        <Navigation className="h-2.5 w-2.5 transform rotate-45" />
                      </div>
                      <span className="text-[8px] font-bold text-red-400 bg-navy-950/80 px-1 rounded mt-0.5">SOS Tech</span>
                    </div>

                    <div className="absolute bottom-2 right-2 text-[8px] text-slate-600 uppercase tracking-widest font-black font-mono">
                      GPS Live Simulation
                    </div>
                  </div>

                  {/* Dispatched worker profile card */}
                  <div className="flex items-center justify-between p-2.5 rounded-xl border border-white/5 bg-navy-900 text-xs">
                    <div className="flex gap-2.5 items-center">
                      <img src={dispatchedWorker?.profilePhoto} alt={dispatchedWorker?.name} className="h-8 w-8 rounded-lg object-cover border border-white/10" />
                      <div>
                        <span className="font-bold text-slate-200 block">{dispatchedWorker?.name}</span>
                        <span className="text-[10px] text-slate-500 font-mono">Call: {dispatchedWorker?.phone}</span>
                      </div>
                    </div>
                    <a 
                      href={`tel:${dispatchedWorker?.phone}`}
                      className="rounded-lg bg-emerald-500 p-2 text-navy-950 hover:bg-emerald-400 hover:shadow-emerald-500/10 shadow-md"
                      title="Call Responder"
                    >
                      <Phone className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              )}

            </div>

            {/* Actions */}
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={handleCancelSOS}
                className="w-full rounded-xl border border-white/5 hover:border-red-500/35 hover:text-red-400 bg-navy-950/40 py-2.5 text-xs font-semibold text-slate-400 transition-all flex items-center justify-center gap-1"
              >
                <XCircle className="h-4 w-4" /> Cancel SOS Request
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
