import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, Star, MapPin, Briefcase, Phone, MessageSquare, 
  Calendar, Clock, CheckCircle, ShieldAlert, Image, Lock
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function WorkerDetailsModal({ worker, isOpen, onClose, onOpenAuth }) {
  const { currentUser, createBooking, bookings } = useApp();
  
  const [bookingDate, setBookingDate] = useState('');
  const [bookingSlot, setBookingSlot] = useState('10:00 AM - 12:00 PM');
  const [bookingDetails, setBookingDetails] = useState('');
  const [bookingAddress, setBookingAddress] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  
  if (!isOpen || !worker) return null;

  // Check if contact info should be unlocked
  const hasActiveBooking = bookings.some(
    b => b.workerId === worker.id && 
    b.userId === currentUser?.id && 
    (b.status === 'approved' || b.status === 'completed' || b.status === 'in_progress')
  );
  
  const isUnlocked = currentUser?.role === 'admin' || hasActiveBooking;

  // Generate generic premium gallery photos if empty
  const defaultGallery = [
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=500&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&auto=format&fit=crop&q=80'
  ];
  const galleryToShow = worker.gallery && worker.gallery.length > 0 ? worker.gallery : defaultGallery;

  const handleBooking = (e) => {
    e.preventDefault();
    if (!currentUser) {
      onOpenAuth();
      return;
    }

    const priceEstimate = Math.floor((worker.serviceCostRange.min + worker.serviceCostRange.max) / 2);
    
    const res = createBooking(worker.id, {
      date: bookingDate,
      timeSlot: bookingSlot,
      address: bookingAddress,
      details: bookingDetails,
      costEstimated: priceEstimate
    });

    if (res.success) {
      setBookingSuccess(true);
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#06b6d4', '#10b981', '#f59e0b']
      });
    }
  };

  const handleClose = () => {
    setBookingSuccess(false);
    setBookingDate('');
    setBookingDetails('');
    setBookingAddress('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-3xl border border-white/5 bg-navy-900 shadow-2xl overflow-hidden my-8 animate-pulse-glow" style={{ animationDuration: '6s' }}>
        
        {/* Top Close Button */}
        <div className="absolute top-4 right-4 z-10">
          <button 
            onClick={handleClose}
            className="rounded-full bg-navy-950/60 p-2 text-slate-400 hover:bg-navy-800 hover:text-slate-200 border border-white/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {bookingSuccess ? (
          /* Booking Success Layout */
          <div className="p-8 text-center flex flex-col items-center justify-center min-h-[500px] space-y-4">
            <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 animate-bounce">
              <CheckCircle className="h-10 w-10 shadow-emerald-glow" />
            </div>
            <h2 className="text-2xl font-black text-white">Booking Request Dispatched!</h2>
            <p className="text-slate-450 max-w-md">
              We have submitted your request to <strong>{worker.name}</strong>. You can track this scheduling on your dashboard.
            </p>
            <div className="rounded-2xl border border-white/5 bg-navy-950/40 p-4.5 text-left max-w-md w-full text-xs space-y-2.5">
              <div className="flex justify-between text-slate-500">
                <span>Worker:</span>
                <span className="text-slate-350 font-bold">{worker.name}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Date & Slot:</span>
                <span className="text-slate-350 font-bold">{bookingDate} | {bookingSlot}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Estimated Cost:</span>
                <span className="text-cyan-400 font-extrabold text-sm">₹{Math.floor((worker.serviceCostRange.min + worker.serviceCostRange.max) / 2)}</span>
              </div>
            </div>
            <button 
              onClick={handleClose}
              className="mt-6 clay-btn-cyan px-6 py-3 text-xs font-black text-navy-950"
            >
              Back to Dashboard
            </button>
          </div>
        ) : (
          /* Profile Details and Booking Panel */
          <div className="grid grid-cols-1 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-white/5">
            
            {/* Left Side: Profile Details */}
            <div className="md:col-span-3 p-6 sm:p-8 space-y-6 max-h-[85vh] overflow-y-auto">
              
              {/* Header profile info */}
              <div className="flex gap-5 items-start">
                <img 
                  src={worker.profilePhoto} 
                  alt={worker.name} 
                  className="h-20 w-20 rounded-2xl object-cover border border-white/5 shadow-md"
                />
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h2 className="text-xl font-black text-white">{worker.name}</h2>
                    {worker.verified ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 px-2.5 py-0.5 text-[9px] font-extrabold text-cyan-400">
                        <CheckCircle className="h-3 w-3" /> VERIFIED
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-navy-950 border border-white/5 px-2.5 py-0.5 text-[9px] font-extrabold text-slate-400">
                        <ShieldAlert className="h-3 w-3" /> PENDING
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] font-extrabold text-cyan-450 uppercase tracking-widest">
                    {worker.category.replace('_', ' ')} Specialist
                  </p>
                  <div className="flex items-center gap-3.5 text-xs text-slate-450 pt-1">
                    <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-slate-500" /> {worker.location}</span>
                    <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5 text-slate-500" /> {worker.experience} Years Exp</span>
                  </div>
                </div>
              </div>

              {/* Cost & Rating Summary Neumorphic Grids */}
              <div className="grid grid-cols-3 gap-3.5 p-4 rounded-2xl bg-navy-950/40 border border-white/5 text-center shadow-neumorphic-pressed">
                <div>
                  <span className="block text-[9px] font-bold text-slate-500 uppercase">Avg Rating</span>
                  <span className="text-sm font-bold text-slate-200 flex items-center justify-center gap-1 mt-0.5">
                    <Star className="h-4 w-4 fill-current text-amber-400" /> {worker.rating}
                  </span>
                </div>
                <div>
                  <span className="block text-[9px] font-bold text-slate-500 uppercase">Jobs Done</span>
                  <span className="text-sm font-bold text-slate-200 block mt-0.5">
                    {worker.reviewCount * 2 + 3}+
                  </span>
                </div>
                <div>
                  <span className="block text-[9px] font-bold text-slate-500 uppercase">Min Rate</span>
                  <span className="text-sm font-bold text-emerald-450 block mt-0.5">
                    ₹{worker.serviceCostRange.min}/{worker.serviceCostRange.unit}
                  </span>
                </div>
              </div>

              {/* Bio description */}
              <div className="space-y-2">
                <h3 className="font-bold text-slate-200 text-xs uppercase tracking-wider text-slate-400">Professional Background</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-normal">
                  {worker.about || 'This worker has not updated their background details.'}
                </p>
              </div>

              {/* Contact Info (Gated) */}
              <div className="space-y-2">
                <h3 className="font-bold text-slate-200 text-xs uppercase tracking-wider text-slate-400">Contact Details</h3>
                {isUnlocked ? (
                  <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-3.5 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-slate-355 font-semibold">
                      <Phone className="h-4 w-4 text-cyan-400 animate-pulse" />
                      <span>{worker.phone}</span>
                    </div>
                    <span className="text-[9px] font-bold text-cyan-400 uppercase tracking-widest shadow-cyan-glow">Unlocked</span>
                  </div>
                ) : (
                  <div className="rounded-xl border border-white/5 bg-navy-950/30 p-3.5 flex items-center justify-between text-xs shadow-neumorphic-pressed">
                    <div className="flex items-center gap-2 text-slate-550">
                      <Lock className="h-4 w-4 text-slate-600" />
                      <span>Phone: +91 ••••• ••••</span>
                    </div>
                    <span className="text-[9px] font-bold text-slate-500 text-right uppercase">
                      unlocked on approval
                    </span>
                  </div>
                )}
              </div>

              {/* Work Gallery */}
              <div className="space-y-3">
                <h3 className="font-bold text-slate-200 text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Image className="h-4 w-4 text-slate-500" /> Work Showcase & Gallery
                </h3>
                <div className="grid grid-cols-3 gap-2.5">
                  {galleryToShow.map((img, i) => (
                    <div key={i} className="h-20 sm:h-24 overflow-hidden rounded-xl border border-white/5 shadow-md">
                      <img src={img} alt="Past Work" className="h-full w-full object-cover hover:scale-110 transition-transform duration-300" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews */}
              <div className="space-y-3.5">
                <h3 className="font-bold text-slate-200 text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <MessageSquare className="h-4 w-4 text-slate-500" /> Client Reviews ({worker.reviews?.length || 0})
                </h3>
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {worker.reviews && worker.reviews.length > 0 ? (
                    worker.reviews.map(rev => (
                      <div key={rev.id} className="rounded-2xl border border-white/5 bg-navy-950/20 p-3.5 text-xs space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-slate-350">{rev.user}</span>
                          <span className="text-[9px] text-slate-500 font-mono">{rev.date}</span>
                        </div>
                        <div className="flex items-center text-amber-400">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star 
                              key={idx} 
                              className={`h-3 w-3 ${idx < Math.floor(rev.rating) ? 'fill-current' : 'text-slate-800'}`} 
                            />
                          ))}
                          <span className="ml-1.5 text-slate-450 font-bold text-[10px]">{rev.rating}★</span>
                        </div>
                        <p className="text-slate-400 leading-relaxed font-normal">{rev.text}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-center py-6 text-xs text-slate-500">No client reviews registered for this profile yet.</p>
                  )}
                </div>
              </div>

            </div>

            {/* Right Side: Interactive Booking Portal */}
            <div className="md:col-span-2 p-6 sm:p-8 bg-navy-950/20 flex flex-col justify-between shadow-inner">
              <div>
                <h3 className="text-base font-black text-white mb-1.5 tracking-wide">Book Service</h3>
                <p className="text-[11px] text-slate-450 mb-6 leading-relaxed font-normal">
                  Request scheduling. Base rate cards: <strong className="text-cyan-400">₹{worker.serviceCostRange.min} - ₹{worker.serviceCostRange.max}</strong>.
                </p>

                <form id="booking-form" onSubmit={handleBooking} className="space-y-4">
                  {/* Date selection */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 mb-1 flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-slate-500" /> Appointment Date
                    </label>
                    <input 
                      type="date" 
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full neumorphic-input text-xs"
                    />
                  </div>

                  {/* Slot Selection */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 mb-1 flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-slate-500" /> Preferred Hours
                    </label>
                    <select 
                      value={bookingSlot}
                      onChange={(e) => setBookingSlot(e.target.value)}
                      className="w-full neumorphic-input text-xs appearance-none"
                    >
                      <option value="09:00 AM - 12:00 PM">Morning (09:00 AM - 12:00 PM)</option>
                      <option value="12:00 PM - 03:00 PM">Noon (12:00 PM - 03:00 PM)</option>
                      <option value="03:00 PM - 06:00 PM">Afternoon (03:00 PM - 06:00 PM)</option>
                      <option value="06:00 PM - 09:00 PM">Evening (06:00 PM - 09:00 PM)</option>
                    </select>
                  </div>

                  {/* Address input */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 mb-1.5">Service Address</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Madhapur Sector 3"
                      value={bookingAddress}
                      onChange={(e) => setBookingAddress(e.target.value)}
                      className="w-full neumorphic-input text-xs"
                    />
                  </div>

                  {/* Problem Details */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 mb-1.5">Problem Details</label>
                    <textarea 
                      required
                      placeholder="e.g. Toilet pipeline leakages..."
                      rows={3}
                      value={bookingDetails}
                      onChange={(e) => setBookingDetails(e.target.value)}
                      className="w-full neumorphic-input text-xs leading-relaxed"
                    />
                  </div>
                </form>
              </div>

              {/* Booking Action */}
              <div className="pt-6 border-t border-white/5 mt-6 space-y-3.5">
                {currentUser ? (
                  <div className="flex justify-between items-center text-xs font-bold text-slate-400">
                    <span>Est Charge:</span>
                    <span className="text-white text-sm font-black">
                      ₹{Math.floor((worker.serviceCostRange.min + worker.serviceCostRange.max) / 2)}
                    </span>
                  </div>
                ) : (
                  <p className="text-[10px] text-amber-400/80 leading-normal text-center font-bold">
                    ⚠️ Log in to schedule dispatches.
                  </p>
                )}

                <button 
                  type="submit"
                  form="booking-form"
                  className="w-full clay-btn-cyan py-3.5 text-xs font-black text-navy-950 shadow-cyan-glow"
                >
                  {currentUser ? 'Request Dispatch Scheduling' : 'Login & Book'}
                </button>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
