import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Users, CheckCircle2, ShieldAlert, 
  TrendingUp, Star, Clock, ToggleLeft, 
  Trash2, Filter, HardHat, Calendar 
} from 'lucide-react';
import { CATEGORIES } from '../data/mockData';

export default function AdminPanel() {
  const { 
    workers, 
    bookings, 
    approveWorker, 
    rejectWorker, 
    toggleWorkerAvailability 
  } = useApp();

  const [activeTab, setActiveTab] = useState('pending_workers'); // 'pending_workers' | 'all_workers' | 'bookings_monitor'
  const [bookingFilter, setBookingFilter] = useState('all');

  // Filter lists
  const pendingWorkers = workers.filter(w => !w.verified);
  const verifiedWorkers = workers.filter(w => w.verified);

  const filteredBookings = bookings.filter(b => {
    if (bookingFilter === 'all') return true;
    return b.status === bookingFilter;
  });

  const totalRevenue = bookings
    .filter(b => b.status === 'completed')
    .reduce((acc, curr) => acc + curr.costEstimated, 0);

  const stats = [
    { label: 'Pending Approvals', value: pendingWorkers.length, icon: ShieldAlert, color: 'text-amber-400' },
    { label: 'Verified Workers', value: verifiedWorkers.length, icon: CheckCircle2, color: 'text-cyan-400' },
    { label: 'Total Services Booked', value: bookings.length, icon: Calendar, color: 'text-indigo-400' },
    { label: 'Revenue Generated', value: `₹${totalRevenue}`, icon: TrendingUp, color: 'text-emerald-400' }
  ];

  return (
    <div className="space-y-6">
      
      {/* Analytics widgets */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="rounded-2xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-4.5 space-y-2 shadow-xl">
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider leading-none">{stat.label}</span>
                <Icon className={`h-4.5 w-4.5 ${stat.color}`} />
              </div>
              <span className="text-xl font-extrabold text-white block">{stat.value}</span>
            </div>
          );
        })}
      </div>

      {/* Tabs Row */}
      <div className="flex gap-2.5 border-b border-white/5 pb-1">
        {[
          { id: 'pending_workers', label: 'Approval Queue', count: pendingWorkers.length },
          { id: 'all_workers', label: 'Manage Workers', count: workers.length },
          { id: 'bookings_monitor', label: 'Booking Monitor', count: bookings.length }
        ].map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-all relative ${
                isActive 
                  ? 'bg-navy-900 text-cyan-400 shadow-neumorphic-pressed' 
                  : 'bg-navy-900/40 text-slate-400 hover:text-slate-200 border border-white/5'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className="ml-1.5 rounded bg-navy-950/60 border border-white/5 px-1.5 py-0.5 text-[9px] font-extrabold text-slate-350">
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      {activeTab === 'pending_workers' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-450 uppercase tracking-wider">Pending Profile Verification Queue</h3>
          </div>

          {pendingWorkers.length === 0 ? (
            <div className="rounded-3xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-8 text-center text-slate-550 text-xs">
              No worker profiles awaiting verification approval.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pendingWorkers.map(worker => {
                const catName = CATEGORIES.find(c => c.id === worker.category)?.name || worker.category;
                return (
                  <div key={worker.id} className="rounded-2xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-5 flex flex-col justify-between space-y-4 shadow-xl">
                    <div className="flex gap-3">
                      <img src={worker.profilePhoto} alt={worker.name} className="h-12 w-12 rounded-xl object-cover border border-white/10 shrink-0" />
                      <div className="min-w-0">
                        <h4 className="font-bold text-sm text-slate-200 truncate">{worker.name}</h4>
                        <p className="text-[9px] font-extrabold text-cyan-455 uppercase tracking-widest">{catName}</p>
                        <div className="text-[10px] text-slate-500 mt-1 flex gap-2 font-mono">
                          <span>Ph: {worker.phone}</span>
                          <span>•</span>
                          <span>Exp: {worker.experience} yrs</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed italic bg-navy-950/20 p-2.5 rounded-xl border border-white/5">
                      "{worker.about}"
                    </p>

                    <div className="flex justify-between items-center text-xs pt-1">
                      <div>
                        <span className="text-slate-500 text-[9px] font-bold uppercase block">Rate Card Requested</span>
                        <span className="font-bold text-slate-350">₹{worker.serviceCostRange.min}-₹{worker.serviceCostRange.max} /{worker.serviceCostRange.unit}</span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => rejectWorker(worker.id)}
                          className="rounded-xl border border-red-500/20 bg-red-500/5 px-3.5 py-1.5 text-xs font-semibold text-red-400 hover:bg-red-500/10 transition-all"
                        >
                          Reject
                        </button>
                        <button
                          onClick={() => approveWorker(worker.id)}
                          className="clay-btn-emerald px-3.5 py-1.5 text-xs font-bold text-navy-950"
                        >
                          Approve Profile
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'all_workers' && (
        <div className="rounded-3xl border border-white/5 bg-navy-900/40 backdrop-blur-xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-navy-950/80 border-b border-white/5 text-slate-550 font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Worker details</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Verification</th>
                  <th className="px-6 py-4">Current Status</th>
                  <th className="px-6 py-4 text-right">Cost Rate</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-350">
                {workers.map(worker => {
                  const catLabel = CATEGORIES.find(c => c.id === worker.category)?.name || worker.category;
                  return (
                    <tr key={worker.id} className="hover:bg-navy-950/20 transition-colors">
                      <td className="px-6 py-4 flex items-center gap-3">
                        <img src={worker.profilePhoto} alt={worker.name} className="h-9 w-9 rounded-full object-cover border border-white/10" />
                        <div>
                          <span className="font-bold text-slate-200 block">{worker.name}</span>
                          <span className="text-[9px] text-slate-500">{worker.location}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-bold text-cyan-400">{catLabel}</td>
                      <td className="px-6 py-4">
                        {worker.verified ? (
                          <span className="clay-indicator-cyan px-2 py-0.5 text-[9px] font-black text-navy-950 shadow-sm">
                            Approved
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded-lg bg-navy-950 px-2 py-0.5 text-[9px] font-bold text-slate-550 border border-white/5 shadow-inner">
                            Pending
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={worker.availabilityStatus}
                          onChange={(e) => toggleWorkerAvailability(worker.id, e.target.value)}
                          className="bg-navy-950 border border-white/5 rounded-lg px-2 py-1 text-slate-350 text-[10px]"
                        >
                          <option value="available">Available</option>
                          <option value="busy">Busy</option>
                          <option value="offline">Offline</option>
                        </select>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-slate-200">
                        ₹{worker.serviceCostRange.min}-{worker.serviceCostRange.max}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => rejectWorker(worker.id)}
                          className="rounded-lg p-2 text-slate-500 hover:text-red-400 hover:bg-navy-950/80 transition-all"
                          title="Remove Worker profile"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'bookings_monitor' && (
        <div className="space-y-4">
          
          {/* Booking Filters Row */}
          <div className="flex gap-2 items-center overflow-x-auto pb-1">
            <Filter className="h-4 w-4 text-slate-500 shrink-0" />
            {['all', 'requested', 'approved', 'in_progress', 'completed', 'cancelled'].map(f => {
              const isActive = bookingFilter === f;
              return (
                <button
                  key={f}
                  onClick={() => setBookingFilter(f)}
                  className={`rounded-lg px-3 py-1.5 text-[9px] font-bold uppercase transition-all whitespace-nowrap ${
                    isActive 
                      ? 'bg-navy-900 text-cyan-400 shadow-neumorphic-pressed' 
                      : 'bg-navy-900/40 text-slate-400 hover:text-slate-200 border border-white/5'
                  }`}
                >
                  {f.replace('_', ' ')}
                </button>
              );
            })}
          </div>

          {/* Table list */}
          <div className="rounded-3xl border border-white/5 bg-navy-900/40 backdrop-blur-xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-navy-950/80 border-b border-white/5 text-slate-550 font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Client Name</th>
                    <th className="px-6 py-4">Assigned Worker</th>
                    <th className="px-6 py-4">Job Specs</th>
                    <th className="px-6 py-4">Appt Date</th>
                    <th className="px-6 py-4">Job Status</th>
                    <th className="px-6 py-4 text-right">Est cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-350">
                  {filteredBookings.map(booking => (
                    <tr key={booking.id} className="hover:bg-navy-950/20 transition-colors">
                      <td className="px-6 py-4">
                        <span className="font-bold text-slate-200 block">{booking.userName}</span>
                        <span className="text-[9px] text-slate-500 font-mono">{booking.userPhone}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-slate-300 block">{booking.workerName}</span>
                        <span className="text-[9px] text-cyan-400 uppercase font-extrabold">{booking.workerCategory}</span>
                      </td>
                      <td className="px-6 py-4 max-w-[200px] truncate leading-relaxed">
                        {booking.details}
                      </td>
                      <td className="px-6 py-4">
                        <span className="block font-semibold text-slate-350">{booking.date}</span>
                        <span className="text-[9px] text-slate-550 font-mono">{booking.timeSlot}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center rounded-lg px-2 py-0.5 text-[9px] font-bold capitalize ${
                          booking.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                          booking.status === 'in_progress' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse' :
                          booking.status === 'approved' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                          booking.status === 'cancelled' ? 'bg-red-500/10 text-red-500 border border-red-500/25' :
                          'bg-navy-950 text-slate-500 border border-white/5'
                        }`}>
                          {booking.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-cyan-400">
                        ₹{booking.costEstimated}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
