import React from 'react';
import { Star, MapPin, CheckCircle, Clock, ShieldAlert, ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';

const getServiceTags = (category) => {
  switch (category) {
    case 'plumber': return ['Tap Leaks', 'Pipe Fittings', 'Basin Repair'];
    case 'electrician': return ['Wiring Work', 'Short Circuit', 'Ceiling Fan'];
    case 'mechanic': return ['Engine Oil', 'Roadside Help', 'Brake Tuning'];
    case 'carpenter': return ['Modular Doors', 'Lock Fitting', 'Wood Repair'];
    case 'furniture_repair': return ['Sofa Cushions', 'Hydraulic Lift', 'Alignments'];
    case 'painter': return ['Wall Paint', 'Texture Stencil', 'Waterproofing'];
    case 'cleaner': return ['Deep Kitchen', 'Bathroom Wash', 'Eco Cleaning'];
    case 'construction': return ['Masonry Works', 'Bricklaying', 'Plastering'];
    case 'hotel_worker': return ['Catering Shifts', 'Server Support', 'Mess Help'];
    case 'hostel_worker': return ['Hostel Warden', 'Mess Duties', 'Room Check'];
    case 'household_service': return ['Cooking Help', 'Daily Cleaning', 'Chores Support'];
    default: return ['Standby Expert', 'Verified Pro'];
  }
};

const getCategoryCover = (category) => {
  switch (category) {
    case 'plumber': return 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=500&auto=format&fit=crop&q=80';
    case 'electrician': return 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&auto=format&fit=crop&q=80';
    case 'mechanic': return 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=500&auto=format&fit=crop&q=80';
    case 'carpenter':
    case 'furniture_repair': return 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=500&auto=format&fit=crop&q=80';
    case 'painter': return 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=500&auto=format&fit=crop&q=80';
    case 'cleaner': return 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=500&auto=format&fit=crop&q=80';
    case 'construction': return 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?w=500&auto=format&fit=crop&q=80';
    default: return 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&auto=format&fit=crop&q=80';
  }
};

export default function WorkerCard({ worker, onViewDetails }) {
  // Find category display name
  const catObj = CATEGORIES.find(c => c.id === worker.category);
  const categoryLabel = catObj ? catObj.name : worker.category;

  const getStatusClass = (status) => {
    switch (status) {
      case 'available':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25';
      case 'busy':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/25';
      default:
        return 'bg-navy-950 text-slate-500 border-white/5';
    }
  };

  // Calculate high-fidelity Trust Score (max 100)
  const trustScore = Math.min(
    Math.round((worker.verified ? 15 : 0) + (worker.rating * 17)),
    100
  );

  const coverPhoto = worker.gallery && worker.gallery.length > 0 ? worker.gallery[0] : getCategoryCover(worker.category);

  return (
    <div className="group relative overflow-hidden flex flex-col h-full rounded-2xl premium-glow-card shadow-2xl">
      
      {/* LinkedIn Gold Border Accent top bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-500 via-amber-400 to-gold-600 opacity-90 z-20" />

      {/* Airbnb style Media Banner */}
      <div className="h-44 w-full overflow-hidden bg-navy-950 relative">
        <img 
          src={coverPhoto} 
          alt={`${worker.name} showcase`} 
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent opacity-80" />

        {/* Floating LinkedIn Premium Standby Badge */}
        <span className="absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-1 rounded-full bg-navy-900/90 border border-gold-400/40 px-2.5 py-0.5 text-[9px] font-black text-gold-400 backdrop-blur-md uppercase tracking-wider shadow-gold-glow">
          <Star className="h-2.5 w-2.5 fill-current text-gold-400" /> Premium Standby
        </span>

        {/* Floating Proximity/Availability status */}
        <span className={`absolute top-3.5 right-3.5 z-10 inline-flex items-center rounded-lg border px-2.5 py-0.5 text-[9px] font-bold capitalize backdrop-blur-md ${getStatusClass(worker.availabilityStatus)}`}>
          <span className="relative flex h-1.5 w-1.5 mr-1.5">
            <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${worker.availabilityStatus === 'available' ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
            <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${worker.availabilityStatus === 'available' ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
          </span>
          {worker.availabilityStatus}
        </span>
      </div>

      {/* Overlapping Avatar Profile circle */}
      <div className="px-5 -mt-9 relative z-10 flex items-end justify-between">
        <div className="relative h-18 w-18 rounded-full border-4 border-navy-900 bg-navy-950 shadow-2xl ring-2 ring-gold-500/35 overflow-hidden">
          <img 
            src={worker.profilePhoto || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'} 
            alt={worker.name} 
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {worker.verified && (
            <span className="absolute bottom-0 right-0 rounded-full bg-gradient-to-r from-gold-400 to-amber-500 p-0.5 border border-navy-900 shadow-md">
              <CheckCircle className="h-3 w-3 text-navy-950 fill-current" />
            </span>
          )}
        </div>

        {/* Urban Company style Booking Counts */}
        <div className="rounded-xl bg-navy-950/85 border border-white/5 px-3 py-1 text-right text-[10px] font-bold text-slate-300 shadow-inner backdrop-blur-md">
          <span className="text-[8px] text-slate-500 block uppercase leading-none font-bold">Platform Rank</span>
          <span className="text-glow-cyan text-cyan-400 font-extrabold">{worker.reviewCount * 2 + 3}+ Completed Jobs</span>
        </div>
      </div>

      {/* Main card details */}
      <div className="p-5 pt-3.5 flex-1 flex flex-col justify-between">
        
        <div className="space-y-3">
          {/* Name & Airbnb Proximity Ratings line */}
          <div>
            <h3 className="truncate font-black text-slate-200 text-lg leading-tight hover:text-gold-400 transition-colors cursor-pointer">
              {worker.name}
            </h3>
            
            <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-400">
              <div className="flex items-center text-gold-400 font-bold">
                <Star className="h-3.5 w-3.5 fill-current mr-0.5" />
                <span>{worker.rating}</span>
              </div>
              <span className="text-slate-650 font-normal">•</span>
              <span>{worker.reviewCount || 0} reviews</span>
              <span className="text-slate-650 font-normal">•</span>
              <div className="flex items-center gap-0.5 text-slate-350 font-medium">
                <MapPin className="h-3 w-3 text-slate-550" />
                <span>{worker.location}</span>
              </div>
            </div>
          </div>

          {/* Urban Company style specialized skill capsules */}
          <div className="flex flex-wrap gap-1.5">
            {getServiceTags(worker.category).map((tag, idx) => (
              <span key={idx} className="rounded-md bg-navy-950/60 border border-white/5 px-2 py-0.5 text-[9px] font-bold text-slate-400 tracking-wide uppercase">
                {tag}
              </span>
            ))}
          </div>

          {/* LinkedIn professional summary bio */}
          <p className="text-[11px] text-slate-450 line-clamp-2 leading-relaxed font-normal italic">
            "{worker.about || 'Verified standby professional technician.'}"
          </p>

          {/* SaaS Trust Score progress bar */}
          <div className="space-y-1">
            <div className="flex justify-between items-center text-[8px] font-extrabold text-slate-500 uppercase tracking-wider">
              <span>Proximity Dispatch Trust</span>
              <span className="text-gold-400 font-black text-glow-gold">{trustScore}% Trust Score</span>
            </div>
            <div className="h-1.5 w-full bg-navy-950 rounded-full overflow-hidden border border-white/5 shadow-inner">
              <div 
                className="h-full bg-gradient-to-r from-gold-500 via-amber-400 to-gold-600 rounded-full shadow-gold-glow transition-all duration-500" 
                style={{ width: `${trustScore}%` }}
              />
            </div>
          </div>
        </div>

        {/* Lower Row: Airbnb style rate card & Urban Company CTA */}
        <div className="mt-4 pt-3.5 border-t border-white/5 flex items-center justify-between">
          <div>
            <span className="block text-[8px] text-slate-500 uppercase font-extrabold tracking-wider leading-none">Hourly rate</span>
            <div className="flex items-baseline text-slate-200">
              <span className="text-base font-black text-white">₹{worker.serviceCostRange.min}</span>
              <span className="text-[10px] text-slate-500 mx-0.5">-</span>
              <span className="text-base font-black text-white">₹{worker.serviceCostRange.max}</span>
              <span className="text-[9px] text-slate-500 font-bold ml-1">/{worker.serviceCostRange.unit}</span>
            </div>
          </div>

          <button 
            onClick={() => onViewDetails(worker)}
            className="clay-btn-gold px-4 py-2 text-xs font-black text-navy-950 tracking-wider shadow-gold-glow flex items-center gap-1 active:scale-95 transition-transform"
          >
            <span>Book Standby</span>
            <ArrowRight className="h-3 w-3 text-navy-950" />
          </button>
        </div>

      </div>

    </div>
  );
}
