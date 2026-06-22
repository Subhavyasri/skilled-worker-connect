import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Lock, Mail, User, Phone, CheckCircle } from 'lucide-react';

export default function AuthModal({ isOpen, onClose }) {
  const { login, signup, addNotification } = useApp();
  
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup' | 'forgot'
  const [role, setRole] = useState('user'); // 'user' | 'worker'
  
  // Form Inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  
  // Forgot Password input
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSubmitted, setForgotSubmitted] = useState(false);

  // Worker Signup specific inputs
  const [category, setCategory] = useState('plumber');
  const [experience, setExperience] = useState('3');
  const [location, setLocation] = useState('Madhapur');
  const [costMin, setCostMin] = useState('200');
  const [costMax, setCostMax] = useState('500');
  const [costUnit, setCostUnit] = useState('hr');
  const [about, setAbout] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (authMode === 'login') {
      const res = login(email, password, role);
      if (res.success) {
        onClose();
        resetForm();
      }
    } else if (authMode === 'signup') {
      const additionalData = role === 'worker' ? {
        category,
        experience: Number(experience),
        location,
        costMin: Number(costMin),
        costMax: Number(costMax),
        costUnit,
        about,
        profilePhoto: `https://images.unsplash.com/photo-${role === 'worker' ? '1506794778202-cad84cf45f1d' : '1534528741775-53994a69daeb'}?w=400&auto=format&fit=crop&q=80`
      } : {};
      
      const res = signup(name, email, password, role, phone, additionalData);
      if (res.success) {
        onClose();
        resetForm();
      }
    }
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setForgotSubmitted(true);
    addNotification(`Password reset token dispatched to ${forgotEmail}. Check your inbox.`);
  };

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setName('');
    setPhone('');
    setForgotEmail('');
    setForgotSubmitted(false);
    setAbout('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-sm">
      <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-white/5 bg-navy-900 shadow-2xl p-6 relative">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-5">
          <h2 className="text-base font-black text-slate-100 uppercase tracking-wider">
            {authMode === 'login' && 'Sign In Portal'}
            {authMode === 'signup' && 'Create Profile'}
            {authMode === 'forgot' && 'Reset Password'}
          </h2>
          <button 
            onClick={() => { onClose(); resetForm(); }}
            className="rounded-full bg-navy-950/60 p-1.5 text-slate-400 hover:bg-navy-800 hover:text-slate-200 border border-white/5"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Auth Body */}
        <div className="overflow-y-auto max-h-[75vh] space-y-4 pr-1">
          {authMode === 'forgot' ? (
            <form onSubmit={handleForgotSubmit} className="space-y-4">
              {forgotSubmitted ? (
                <div className="text-center py-6 space-y-3">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  <h3 className="text-xs font-bold text-slate-200 uppercase">Recovery Email Sent</h3>
                  <p className="text-[11px] text-slate-400 max-w-sm mx-auto leading-relaxed">
                    Check your registered coordinates: <strong>{forgotEmail}</strong>.
                  </p>
                  <button 
                    type="button"
                    onClick={() => { setAuthMode('login'); setForgotSubmitted(false); }}
                    className="mt-4 text-xs font-bold text-cyan-400 hover:text-cyan-300 underline"
                  >
                    Return to Login
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs text-slate-450 leading-relaxed font-normal">
                    Provide the email address registered with your customer or worker profile, and we will send a direct link to choose a new password.
                  </p>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 mb-1">Registered Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                      <input 
                        type="email" 
                        required
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        placeholder="e.g. anil@example.com"
                        className="w-full neumorphic-input pl-9.5 text-xs shadow-neumorphic-pressed"
                      />
                    </div>
                  </div>
                  <button 
                    type="submit"
                    className="w-full clay-btn-cyan py-3 text-xs font-black text-navy-950 uppercase"
                  >
                    Send Recovery Email
                  </button>
                  <div className="text-center pt-2">
                    <button 
                      type="button"
                      onClick={() => setAuthMode('login')}
                      className="text-xs text-slate-500 hover:text-slate-350"
                    >
                      Back to Sign In
                    </button>
                  </div>
                </div>
              )}
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Role Select Buttons */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-2">Account Role</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole('user')}
                    className={`rounded-xl border py-2.5 text-center text-xs font-bold transition-all ${
                      role === 'user'
                        ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400 shadow-cyan-glow'
                        : 'border-white/5 bg-navy-950/30 text-slate-400 hover:bg-navy-800'
                    }`}
                  >
                    Customer Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('worker')}
                    className={`rounded-xl border py-2.5 text-center text-xs font-bold transition-all ${
                      role === 'worker'
                        ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400 shadow-cyan-glow'
                        : 'border-white/5 bg-navy-950/30 text-slate-400 hover:bg-navy-800'
                    }`}
                  >
                    Skilled Worker
                  </button>
                </div>
              </div>

              {/* Form Input fields */}
              <div className="space-y-3.5">
                {authMode === 'signup' && (
                  <>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1.5">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                        <input 
                          type="text" 
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Ramesh Kumar"
                          className="w-full neumorphic-input pl-9.5 text-xs shadow-neumorphic-pressed"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1.5">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                        <input 
                          type="tel" 
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. 9123456789"
                          className="w-full neumorphic-input pl-9.5 text-xs shadow-neumorphic-pressed"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. name@example.com"
                      className="w-full neumorphic-input pl-9.5 text-xs shadow-neumorphic-pressed"
                    />
                  </div>
                  {authMode === 'login' && (
                    <span className="text-[9px] text-slate-500 mt-1.5 block font-mono">
                      Mock seeds: <strong className="text-slate-400">user@example.com</strong> or <strong className="text-slate-400">ramesh@example.com</strong>.
                    </span>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-[10px] font-bold text-slate-400">Password</label>
                    {authMode === 'login' && (
                      <button 
                        type="button" 
                        onClick={() => setAuthMode('forgot')}
                        className="text-[10px] text-cyan-400 hover:text-cyan-300 font-bold"
                      >
                        Forgot?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                    <input 
                      type="password" 
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full neumorphic-input pl-9.5 text-xs shadow-neumorphic-pressed"
                    />
                  </div>
                </div>

                {/* Worker Specific Signup Fields */}
                {authMode === 'signup' && role === 'worker' && (
                  <div className="space-y-3.5 pt-3.5 border-t border-white/5">
                    <h3 className="text-[10px] font-extrabold text-cyan-400 uppercase tracking-widest">Worker Profile Card</h3>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Category</label>
                        <select 
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full neumorphic-input text-[11px] py-2 appearance-none"
                        >
                          <option value="plumber">Plumber</option>
                          <option value="electrician">Electrician</option>
                          <option value="mechanic">Mechanic</option>
                          <option value="carpenter">Carpenter</option>
                          <option value="furniture_repair">Furniture Repair</option>
                          <option value="painter">Painter</option>
                          <option value="cleaner">Cleaner</option>
                          <option value="construction">Mason/Construction</option>
                          <option value="hotel_worker">Hotel/Restaurant</option>
                          <option value="hostel_worker">Hostel Staff</option>
                          <option value="household_service">Household Help</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Experience (Yrs)</label>
                        <input 
                          type="number" 
                          min="1" 
                          max="40"
                          value={experience}
                          onChange={(e) => setExperience(e.target.value)}
                          className="w-full neumorphic-input text-[11px] py-2"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Service Zone</label>
                        <select 
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="w-full neumorphic-input text-[11px] py-2 appearance-none"
                        >
                          <option value="Madhapur">Madhapur</option>
                          <option value="Gachibowli">Gachibowli</option>
                          <option value="Kukatpally">Kukatpally</option>
                          <option value="Jubilee Hills">Jubilee Hills</option>
                          <option value="Banjara Hills">Banjara Hills</option>
                          <option value="Ameerpet">Ameerpet</option>
                          <option value="Secunderabad">Secunderabad</option>
                          <option value="Begumpet">Begumpet</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Rate Range (₹)</label>
                        <div className="flex items-center gap-1.5">
                          <input 
                            type="number" 
                            placeholder="Min"
                            value={costMin}
                            onChange={(e) => setCostMin(e.target.value)}
                            className="w-full neumorphic-input text-[10px] text-center px-1.5 py-2"
                          />
                          <span className="text-slate-550 text-xs">-</span>
                          <input 
                            type="number" 
                            placeholder="Max"
                            value={costMax}
                            onChange={(e) => setCostMax(e.target.value)}
                            className="w-full neumorphic-input text-[10px] text-center px-1.5 py-2"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Professional Bio</label>
                      <textarea 
                        value={about}
                        onChange={(e) => setAbout(e.target.value)}
                        placeholder="Specialization background..."
                        rows={2}
                        className="w-full neumorphic-input text-[11px]"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button 
                type="submit"
                className="w-full clay-btn-cyan py-3 text-xs font-black text-navy-950 uppercase tracking-wider"
              >
                {authMode === 'login' ? 'Sign In' : 'Register Profile'}
              </button>

              {/* Toggle Signup/Login Links */}
              <div className="text-center pt-1">
                {authMode === 'login' ? (
                  <p className="text-xs text-slate-500">
                    Need coordinates?{' '}
                    <button 
                      type="button" 
                      onClick={() => setAuthMode('signup')}
                      className="text-cyan-400 hover:text-cyan-300 font-bold"
                    >
                      Sign Up
                    </button>
                  </p>
                ) : (
                  <p className="text-xs text-slate-500">
                    Registered profile?{' '}
                    <button 
                      type="button" 
                      onClick={() => setAuthMode('login')}
                      className="text-cyan-400 hover:text-cyan-300 font-bold"
                    >
                      Sign In
                    </button>
                  </p>
                )}
              </div>

            </form>
          )}
        </div>
      </div>
    </div>
  );
}
