import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  User, Phone, Mail, MapPin, Briefcase, 
  DollarSign, UploadCloud, ArrowLeft, ArrowRight, Check, CheckCircle, Loader 
} from 'lucide-react';
import { CATEGORIES, LOCATIONS } from '../data/mockData';
import confetti from 'canvas-confetti';

export default function WorkerRegisterPage({ onBackToHome }) {
  const { signup } = useApp();

  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState(false);

  // Form State variables
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('Madhapur');

  const [category, setCategory] = useState('plumber');
  const [experience, setExperience] = useState('3');
  const [costMin, setCostMin] = useState('200');
  const [costMax, setCostMax] = useState('500');
  const [costUnit, setCostUnit] = useState('hr');
  const [about, setAbout] = useState('');

  // Portfolio uploads state
  const [profilePhotoMock, setProfilePhotoMock] = useState(null);
  const [galleryMocks, setGalleryMocks] = useState([]);
  const [isUploading, setIsUploading] = useState(false);

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleFileDrop = (e, type) => {
    e.preventDefault();
    setIsUploading(true);
    
    setTimeout(() => {
      if (type === 'profile') {
        setProfilePhotoMock('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80');
      } else {
        setGalleryMocks([
          'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=200&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=200&auto=format&fit=crop&q=80'
        ]);
      }
      setIsUploading(false);
    }, 1200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Default mock images if they didn't upload any
    const finalProfile = profilePhotoMock || `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80`;
    
    const res = signup(name, email, 'password123', 'worker', phone, {
      category,
      experience: Number(experience),
      location,
      costMin: Number(costMin),
      costMax: Number(costMax),
      costUnit,
      about,
      profilePhoto: finalProfile
    });

    if (res.success) {
      setSuccess(true);
      confetti({
        particleCount: 155,
        spread: 95,
        origin: { y: 0.65 },
        colors: ['#06b6d4', '#10b981', '#4f46e5']
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Back button */}
      {!success && (
        <button 
          onClick={onBackToHome}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </button>
      )}

      {success ? (
        /* SUCCESS PORTAL SCREEN */
        <div className="rounded-3xl border border-white/5 bg-navy-900/60 backdrop-blur-xl p-8 text-center flex flex-col items-center justify-center min-h-[450px] space-y-4 shadow-2xl">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 animate-bounce">
            <CheckCircle className="h-11 w-11 shadow-emerald-glow" />
          </div>
          <h2 className="text-2xl font-black text-white">Registration Application Submitted!</h2>
          <p className="text-xs text-slate-450 max-w-md mx-auto leading-relaxed">
            Welcome to the Skilled Worker Connect family, <strong>{name}</strong>! Your application has been logged. Our administrative team will review your profile, base rates, and credentials within 24 hours.
          </p>
          <div className="rounded-2xl border border-white/5 bg-navy-950/40 p-4.5 max-w-sm w-full text-xs text-left space-y-2.5">
            <div className="flex justify-between">
              <span className="text-slate-500">Service Category:</span>
              <span className="text-cyan-400 font-bold capitalize">{category}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Experience Profile:</span>
              <span className="text-slate-300 font-bold">{experience} Years</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Verification Status:</span>
              <span className="text-amber-400 font-bold uppercase tracking-wider">Awaiting Review</span>
            </div>
          </div>

          <button 
            onClick={onBackToHome}
            className="mt-6 clay-btn-cyan px-6 py-3 text-xs font-black text-navy-950"
          >
            Return to Dashboard
          </button>
        </div>
      ) : (
        /* REGISTRATION FORM STEPS */
        <div className="rounded-3xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-6 sm:p-8 space-y-6 shadow-2xl">
          
          <div className="space-y-1.5 border-b border-white/5 pb-5">
            <h1 className="text-2xl font-black text-white tracking-wide">Skilled Worker Registration</h1>
            <p className="text-xs text-slate-400">Join our network of verified plumbers, electricians, cleaners, and mechanics.</p>
          </div>

          {/* Steps Timeline Header */}
          <div className="flex items-center justify-between max-w-md mx-auto py-2">
            {[
              { stepNum: 1, label: 'Identity' },
              { stepNum: 2, label: 'Credentials' },
              { stepNum: 3, label: 'Portfolio' }
            ].map(s => {
              const isActive = step === s.stepNum;
              const isPast = step > s.stepNum;
              return (
                <div key={s.stepNum} className="flex flex-col items-center relative">
                  <div 
                    className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold transition-all ${
                      isActive
                        ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400 ring-4 ring-cyan-500/10'
                        : isPast
                          ? 'clay-indicator-cyan text-navy-950 font-black'
                          : 'border-white/5 bg-navy-950/40 text-slate-550 shadow-neumorphic-pressed'
                    }`}
                  >
                    {isPast ? <Check className="h-4.5 w-4.5" /> : s.stepNum}
                  </div>
                  <span className="mt-1.5 block text-[9px] font-bold text-slate-500 uppercase tracking-wider">{s.label}</span>
                </div>
              );
            })}
          </div>

          {/* Form input sections */}
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* STEP 1: Personal Info */}
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">Step 1: Contact Details & Service Zone</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 mb-1.5">Full Legal Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                      <input 
                        type="text" 
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Ramesh Kumar"
                        className="w-full neumorphic-input text-xs pl-9.5"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 mb-1.5">Phone Number (WhatsApp Active)</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                      <input 
                        type="tel" 
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 9123456789"
                        className="w-full neumorphic-input text-xs pl-9.5"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 mb-1.5">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                      <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. ramesh@example.com"
                        className="w-full neumorphic-input text-xs pl-9.5"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 mb-1.5">Operating Location Zone</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                      <select 
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full neumorphic-input text-xs pl-9.5 appearance-none"
                      >
                        {LOCATIONS.map(loc => (
                          <option key={loc} value={loc}>{loc}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Service / Professional Skills details */}
            {step === 2 && (
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">Step 2: Service Specialties & Pricing Card</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Category select */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 mb-1.5">Service Skill Category</label>
                    <div className="relative">
                      <Briefcase className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                      <select 
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full neumorphic-input text-xs pl-9.5 appearance-none"
                      >
                        {CATEGORIES.map(cat => (
                          <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Experience */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 mb-1.5">Years of Experience</label>
                    <input 
                      type="number" 
                      min="1" 
                      max="40"
                      required
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full neumorphic-input text-xs"
                    />
                  </div>

                  {/* Base min/max rates */}
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-slate-400 mb-1.5">Proposed Rates Range (₹)</label>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="relative col-span-1">
                        <DollarSign className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                        <input 
                          type="number" 
                          placeholder="Min"
                          required
                          value={costMin}
                          onChange={(e) => setCostMin(e.target.value)}
                          className="w-full neumorphic-input text-xs pl-8 text-center"
                        />
                      </div>
                      <div className="relative col-span-1">
                        <DollarSign className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                        <input 
                          type="number" 
                          placeholder="Max"
                          required
                          value={costMax}
                          onChange={(e) => setCostMax(e.target.value)}
                          className="w-full neumorphic-input text-xs pl-8 text-center"
                        />
                      </div>
                      <select 
                        value={costUnit}
                        onChange={(e) => setCostUnit(e.target.value)}
                        className="w-full neumorphic-input text-xs col-span-1"
                      >
                        <option value="hr">Per Hour</option>
                        <option value="service">Per Service</option>
                      </select>
                    </div>
                  </div>

                  {/* Description Bio */}
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-slate-400 mb-1.5">Detailed Background Bio</label>
                    <textarea 
                      required
                      rows={3}
                      value={about}
                      onChange={(e) => setAbout(e.target.value)}
                      placeholder="Describe your qualifications, specific repair focus..."
                      className="w-full neumorphic-input text-xs leading-relaxed"
                    />
                  </div>

                </div>
              </div>
            )}

            {/* STEP 3: Showcase & Portfolio uploading Mock */}
            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">Step 3: Upload Profile Picture & Showcases</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Profile photo drag and drop */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-bold text-slate-400">Profile Photo</label>
                    <div 
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => handleFileDrop(e, 'profile')}
                      onClick={(e) => handleFileDrop(e, 'profile')}
                      className="cursor-pointer border-2 border-dashed border-white/5 hover:border-cyan-500/30 rounded-2xl bg-navy-950/20 p-5 text-center flex flex-col items-center justify-center min-h-[140px] hover:bg-navy-950/40 transition-all shadow-neumorphic-pressed"
                    >
                      {profilePhotoMock ? (
                        <div className="space-y-1.5">
                          <img src={profilePhotoMock} alt="Preview" className="h-14 w-14 rounded-full object-cover border border-cyan-500/20 shadow-cyan-glow mx-auto" />
                          <span className="text-[10px] text-cyan-400 font-bold block">✓ Profile picture uploaded</span>
                        </div>
                      ) : (
                        <div className="space-y-1 text-slate-500">
                          <div className="clay-indicator-cyan flex h-9 w-9 items-center justify-center mx-auto mb-1">
                            <UploadCloud className="h-5 w-5 text-navy-950" />
                          </div>
                          <span className="text-xs font-bold text-slate-400 block">Drag & Drop or Click</span>
                          <span className="text-[9px] block text-slate-600">Supports JPG, PNG (Max 2MB)</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Portfolio Gallery Photos */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-bold text-slate-400">Work Showcase Portfolio (Max 3 pictures)</label>
                    <div 
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => handleFileDrop(e, 'gallery')}
                      onClick={(e) => handleFileDrop(e, 'gallery')}
                      className="cursor-pointer border-2 border-dashed border-white/5 hover:border-cyan-500/30 rounded-2xl bg-navy-950/20 p-5 text-center flex flex-col items-center justify-center min-h-[140px] hover:bg-navy-950/40 transition-all shadow-neumorphic-pressed"
                    >
                      {galleryMocks.length > 0 ? (
                        <div className="space-y-2">
                          <div className="flex gap-1.5 justify-center">
                            {galleryMocks.map((img, i) => (
                              <img key={i} src={img} alt="Showcase" className="h-10 w-10 rounded-lg object-cover border border-white/10" />
                            ))}
                          </div>
                          <span className="text-[10px] text-cyan-400 font-bold block">✓ {galleryMocks.length} photos uploaded</span>
                        </div>
                      ) : (
                        <div className="space-y-1 text-slate-500">
                          <div className="clay-indicator-cyan flex h-9 w-9 items-center justify-center mx-auto mb-1">
                            <UploadCloud className="h-5 w-5 text-navy-950" />
                          </div>
                          <span className="text-xs font-bold text-slate-400 block">Drag & Drop or Click</span>
                          <span className="text-[9px] block text-slate-600">Showcase past plumbing/wiring works</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Uploading progress indicator */}
                  {isUploading && (
                    <div className="sm:col-span-2 py-2 flex items-center justify-center gap-1.5 text-xs text-slate-400 animate-pulse">
                      <Loader className="h-4 w-4 animate-spin text-cyan-400" /> Uploading assets to secure server...
                    </div>
                  )}

                </div>
              </div>
            )}

            {/* Stepper Buttons Row */}
            <div className="flex justify-between items-center border-t border-white/5 pt-5 mt-4">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="rounded-xl bg-navy-800 text-slate-350 hover:text-white px-5 py-2.5 text-xs font-semibold shadow-neumorphic-button active:shadow-neumorphic-pressed transition-all"
                >
                  <ArrowLeft className="mr-1 h-4 w-4 inline" /> Previous Step
                </button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="rounded-xl bg-navy-800 text-slate-350 hover:text-white px-5 py-2.5 text-xs font-bold shadow-neumorphic-button hover:border-cyan-500/20 transition-all ml-auto"
                >
                  Next Step <ArrowRight className="ml-1 h-4 w-4 inline" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="clay-btn-cyan py-2.5 px-6 text-xs font-black text-navy-950 shadow-cyan-glow transition-all ml-auto"
                >
                  Submit Registration Application
                </button>
              )}
            </div>

          </form>

        </div>
      )}

    </div>
  );
}
