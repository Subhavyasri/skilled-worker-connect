import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Star, Calendar, Clock, MapPin, 
  CheckCircle, MessageSquare, AlertCircle, XCircle 
} from 'lucide-react';
import { CATEGORIES } from '../data/mockData';

export default function BookingTracker() {
  const { 
    currentUser, 
    bookings, 
    updateBookingStatus, 
    addReview 
  } = useApp();

  const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState(5);
  const [activeReviewId, setActiveReviewId] = useState(null);

  // Filter bookings based on active role
  const displayedBookings = bookings.filter(b => {
    if (currentUser?.role === 'admin') return true;
    if (currentUser?.role === 'worker') return b.workerId === currentUser.id;
    return b.userId === currentUser?.id;
  });

  const getStatusStep = (status) => {
    switch (status) {
      case 'requested': return 1;
      case 'approved': return 2;
      case 'in_progress': return 3;
      case 'completed': return 4;
      default: return 0;
    }
  };

  const handleReviewSubmit = (e, bookingId, workerId) => {
    e.preventDefault();
    if (!reviewText.trim()) return;
    addReview(bookingId, workerId, rating, reviewText);
    setReviewText('');
    setRating(5);
    setActiveReviewId(null);
  };

  if (!currentUser) {
    return (
      <div className="rounded-2xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-8 text-center text-slate-500 font-semibold uppercase text-xs">
        Sign in to track coordinates and dispatches.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Header count */}
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
          {currentUser.role === 'worker' ? 'Technician Dispatch Board' : 'Active Appointments Registry'}
        </h3>
        <span className="text-[10px] text-slate-500 font-bold uppercase">
          {displayedBookings.length} Total Logs
        </span>
      </div>

      {displayedBookings.length === 0 ? (
        <div className="rounded-3xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-8 text-center text-slate-500 text-xs">
          No bookings or dispatches recorded. Find professionals to schedule.
        </div>
      ) : (
        <div className="space-y-5">
          {displayedBookings.map(booking => {
            const currentStep = getStatusStep(booking.status);
            const isCancelled = booking.status === 'cancelled';
            const catObj = CATEGORIES.find(c => c.id === booking.workerCategory);
            const catLabel = catObj ? catObj.name : booking.workerCategory;

            return (
              <div 
                key={booking.id} 
                className="rounded-2xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-5 sm:p-6 space-y-5 relative overflow-hidden shadow-2xl"
              >
                
                {/* Cancelled watermark */}
                {isCancelled && (
                  <div className="absolute top-0 right-0 bg-red-500/10 text-red-500 px-3.5 py-1 text-[9px] font-black border-l border-b border-red-500/20 uppercase tracking-widest rounded-bl-xl">
                    Cancelled
                  </div>
                )}

                {/* Info summary */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-extrabold text-cyan-400 uppercase tracking-wider">{catLabel}</span>
                      <span className="text-[9px] text-slate-500 font-mono">LOG: #{booking.id}</span>
                    </div>
                    <h4 className="text-base font-bold text-slate-200">
                      {currentUser.role === 'worker' ? `Customer: ${booking.userName}` : `Technician: ${booking.workerName}`}
                    </h4>
                  </div>
                  <div className="text-right">
                    <span className="block text-[9px] text-slate-500 uppercase font-bold tracking-wider">Estimated Budget</span>
                    <span className="text-sm font-black text-cyan-400 text-glow-cyan">₹{booking.costEstimated}</span>
                  </div>
                </div>

                {/* Progress Stepper */}
                {!isCancelled && (
                  <div className="py-3">
                    {/* Stepper bar */}
                    <div className="relative flex items-center justify-between">
                      {/* Line background */}
                      <div className="absolute left-0 right-0 h-0.5 bg-navy-950 z-0 border-b border-white/5 shadow-neumorphic-pressed" />
                      {/* Active line width */}
                      <div 
                        className="absolute left-0 h-0.5 bg-cyan-400 z-0 transition-all duration-500 shadow-cyan-glow" 
                        style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
                      />

                      {/* Steps */}
                      {[
                        { step: 1, label: 'Requested' },
                        { step: 2, label: 'Approved' },
                        { step: 3, label: 'In Progress' },
                        { step: 4, label: 'Completed' }
                      ].map(item => {
                        const isActive = currentStep >= item.step;
                        const isCurrent = currentStep === item.step;

                        return (
                          <div key={item.step} className="relative z-10 flex flex-col items-center">
                            <div 
                              className={`flex h-6.5 w-6.5 items-center justify-center rounded-full border transition-all ${
                                isCurrent 
                                  ? 'border-cyan-500 bg-navy-900 text-cyan-400 ring-4 ring-cyan-500/10' 
                                  : isActive 
                                    ? 'clay-indicator-cyan text-navy-950 font-black' 
                                    : 'border-white/5 bg-navy-900 text-slate-600 shadow-neumorphic-button'
                              }`}
                            >
                              {isActive && item.step < currentStep ? (
                                <CheckCircle className="h-3.5 w-3.5" />
                              ) : (
                                <span className="text-[10px] font-black">{item.step}</span>
                              )}
                            </div>
                            <span className={`mt-1.5 text-[8px] font-extrabold uppercase tracking-wider ${isActive ? 'text-slate-350 font-bold' : 'text-slate-600'}`}>
                              {item.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Booking details, address, date */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 p-4 rounded-xl bg-navy-950/40 border border-white/5 text-xs shadow-neumorphic-pressed">
                  <div className="flex items-start gap-1.5 text-slate-400">
                    <Calendar className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[9px] text-slate-500 uppercase font-bold tracking-wider">Date Coordinates</span>
                      <span className="font-semibold text-slate-350">{booking.date}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-1.5 text-slate-400">
                    <Clock className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[9px] text-slate-500 uppercase font-bold tracking-wider">Schedule window</span>
                      <span className="font-semibold text-slate-350">{booking.timeSlot}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-1.5 text-slate-400">
                    <MapPin className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[9px] text-slate-500 uppercase font-bold tracking-wider">Service Location</span>
                      <span className="font-semibold text-slate-350 truncate block max-w-[200px]">{booking.address}</span>
                    </div>
                  </div>
                  <div className="md:col-span-3 pt-2.5 border-t border-white/5 text-slate-450 leading-relaxed font-normal">
                    <span className="font-bold text-slate-350">Problem Specifications:</span> {booking.details}
                  </div>
                </div>

                {/* Contact phone helper for clients */}
                {!isCancelled && booking.status !== 'requested' && currentUser.role === 'user' && (
                  <div className="flex items-center gap-2 rounded-xl bg-cyan-500/5 border border-cyan-500/10 px-3.5 py-2.5 text-xs text-slate-300">
                    <AlertCircle className="h-4 w-4 text-cyan-400 shrink-0" />
                    <span>
                      Technician confirmed! Direct dial: <strong className="text-cyan-400 font-bold">{booking.userPhone}</strong>. Call to align en-route coordinates.
                    </span>
                  </div>
                )}

                {/* Action Row */}
                <div className="flex flex-col sm:flex-row justify-end gap-2.5 pt-1">
                  
                  {currentUser.role === 'user' && booking.status === 'requested' && (
                    <button
                      onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                      className="rounded-xl border border-red-500/20 bg-red-500/5 hover:bg-red-500/10 px-4 py-2.5 text-xs font-semibold text-red-400 transition-all"
                    >
                      Cancel Schedule Request
                    </button>
                  )}

                  {/* Worker State changes */}
                  {(currentUser.role === 'worker' || currentUser.role === 'admin') && (
                    <>
                      {booking.status === 'requested' && (
                        <div className="flex gap-2 w-full sm:w-auto">
                          <button
                            onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                            className="flex-1 sm:flex-none rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-2 text-xs font-bold text-red-400 hover:bg-red-500/10 transition-all"
                          >
                            Decline
                          </button>
                          <button
                            onClick={() => updateBookingStatus(booking.id, 'approved')}
                            className="flex-1 sm:flex-none clay-btn-cyan px-4 py-2 text-xs font-bold text-navy-950"
                          >
                            Accept & Approve
                          </button>
                        </div>
                      )}

                      {booking.status === 'approved' && (
                        <button
                          onClick={() => updateBookingStatus(booking.id, 'in_progress')}
                          className="w-full sm:w-auto clay-btn-cyan px-4 py-2 text-xs font-bold text-navy-950"
                        >
                          Mark as In Progress (Started)
                        </button>
                      )}

                      {booking.status === 'in_progress' && (
                        <button
                          onClick={() => updateBookingStatus(booking.id, 'completed')}
                          className="w-full sm:w-auto clay-btn-cyan px-4 py-2 text-xs font-bold text-navy-950"
                        >
                          Mark as Completed (Job Finished)
                        </button>
                      )}
                    </>
                  )}

                  {/* Rating / Review flow for customers upon completion */}
                  {currentUser.role === 'user' && booking.status === 'completed' && !booking.reviewed && (
                    <div className="w-full">
                      {activeReviewId === booking.id ? (
                        /* Review Input form */
                        <form 
                          onSubmit={(e) => handleReviewSubmit(e, booking.id, booking.workerId)}
                          className="mt-3.5 space-y-3.5 border-t border-white/5 pt-3.5"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-bold text-slate-400">Rate Quality of Service:</span>
                            <div className="flex gap-1 text-amber-400">
                              {[1, 2, 3, 4, 5].map(num => (
                                <button
                                  key={num}
                                  type="button"
                                  onClick={() => setRating(num)}
                                  className="focus:outline-none"
                                >
                                  <Star className={`h-4.5 w-4.5 ${num <= rating ? 'fill-current' : 'text-slate-800'}`} />
                                </button>
                              ))}
                            </div>
                            <span className="text-xs font-bold text-slate-350">{rating} / 5</span>
                          </div>
                          
                          <div>
                            <textarea
                              required
                              rows={2.5}
                              value={reviewText}
                              onChange={(e) => setReviewText(e.target.value)}
                              placeholder={`Write your experience working with ${booking.workerName}...`}
                              className="w-full neumorphic-input text-xs"
                            />
                          </div>

                          <div className="flex justify-end gap-2 text-xs">
                            <button
                              type="button"
                              onClick={() => { setActiveReviewId(null); setReviewText(''); }}
                              className="rounded-xl bg-navy-800 px-3.5 py-2 text-slate-400 hover:text-slate-200"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="clay-btn-cyan px-4 py-2 text-xs font-bold text-navy-950 shadow-cyan-glow"
                            >
                              Submit Review
                            </button>
                          </div>
                        </form>
                      ) : (
                        <button
                          onClick={() => setActiveReviewId(booking.id)}
                          className="w-full rounded-xl bg-cyan-500/10 border border-cyan-500/20 hover:border-cyan-500/50 px-4 py-2.5 text-xs font-bold text-cyan-400 transition-all flex items-center justify-center gap-1.5"
                        >
                          <MessageSquare className="h-4 w-4" /> Share Feedback & Review Worker
                        </button>
                      )}
                    </div>
                  )}

                  {/* Reviewed placeholder */}
                  {currentUser.role === 'user' && booking.status === 'completed' && booking.reviewed && (
                    <span className="text-xs font-bold text-cyan-400 flex items-center gap-1">
                      ✓ Feedback Submitted
                    </span>
                  )}

                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
