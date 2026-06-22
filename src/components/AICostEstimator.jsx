import React, { useState, useEffect } from 'react';
import { CATEGORIES } from '../data/mockData';
import { Calculator, AlertCircle, FileText, ArrowRight, Check } from 'lucide-react';

const BASE_RATES = {
  plumber: { labor: 350, materials: 250, desc: 'Bathroom taps, pipeline leaks, sink drains' },
  electrician: { labor: 300, materials: 300, desc: 'Ceiling fans, wiring, short circuit testing' },
  mechanic: { labor: 400, materials: 500, desc: '2/4 wheeler servicing, spark plug replacements' },
  carpenter: { labor: 450, materials: 400, desc: 'Door locks, handles, furniture modifications' },
  furniture_repair: { labor: 350, materials: 350, desc: 'Sofa cushioning, table alignments' },
  painter: { labor: 500, materials: 1200, desc: 'Wall scraping, royal play stencils' },
  cleaner: { labor: 400, materials: 150, desc: 'Deep bathroom wash, kitchen degreasing' },
  construction: { labor: 600, materials: 1500, desc: 'Mason wall construction, plastering repairs' },
  hotel_worker: { labor: 250, materials: 0, desc: 'Catering support, server shifts' },
  hostel_worker: { labor: 250, materials: 0, desc: 'Warden duties, mess help shifts' },
  household_service: { labor: 300, materials: 50, desc: 'Cooking help, dish washing, general chores' }
};

export default function AICostEstimator({ onBookWithEstimate }) {
  const [category, setCategory] = useState('plumber');
  const [scale, setScale] = useState('medium'); // 'small' | 'medium' | 'large'
  const [urgency, setUrgency] = useState('normal'); // 'normal' | 'urgent' | 'emergency'
  const [materials, setMaterials] = useState('included'); // 'included' | 'excluded'
  const [distance, setDistance] = useState('near'); // 'near' (0-5km) | 'mid' (5-15km) | 'far' (15km+)
  
  // Output state
  const [estimate, setEstimate] = useState(null);
  const [aiReport, setAiReport] = useState('');

  useEffect(() => {
    calculateEstimate();
  }, [category, scale, urgency, materials, distance]);

  const calculateEstimate = () => {
    const rateInfo = BASE_RATES[category] || { labor: 300, materials: 200 };
    
    // Scale Multipliers
    let scaleMult = 1.0;
    if (scale === 'small') scaleMult = 0.6;
    if (scale === 'large') scaleMult = 2.4;

    // Urgency Multipliers
    let urgencyMult = 1.0;
    if (urgency === 'urgent') urgencyMult = 1.3;
    if (urgency === 'emergency') urgencyMult = 1.7;

    // Base Labor Charge
    const baseLabor = Math.round(rateInfo.labor * scaleMult * urgencyMult);

    // Travel Charge
    let travelCharge = 50;
    if (distance === 'mid') travelCharge = 150;
    if (distance === 'far') travelCharge = 300;

    // Material Charges
    let materialCharge = 0;
    if (materials === 'included') {
      let materialScaleMult = 1.0;
      if (scale === 'small') materialScaleMult = 0.4;
      if (scale === 'large') materialScaleMult = 3.0;
      materialCharge = Math.round(rateInfo.materials * materialScaleMult);
    }

    // Surcharges
    const urgencySurcharge = urgency !== 'normal' ? Math.round(baseLabor * (urgencyMult - 1)) : 0;
    const finalLabor = baseLabor - urgencySurcharge;

    const subtotal = finalLabor + urgencySurcharge + travelCharge + materialCharge;
    const platformFee = 49;
    const gst = Math.round(subtotal * 0.18);
    const total = subtotal + platformFee + gst;

    setEstimate({
      labor: finalLabor,
      surcharge: urgencySurcharge,
      travel: travelCharge,
      materials: materialCharge,
      platform: platformFee,
      gst,
      total
    });

    const catName = CATEGORIES.find(c => c.id === category)?.name || category;
    const scaleText = scale === 'small' ? 'Minor fix' : scale === 'medium' ? 'Standard apartment repair' : 'Full scale civil renovations';
    const urgencyText = urgency === 'normal' ? 'Standard dispatch' : urgency === 'urgent' ? 'High priority' : 'SOS Emergency response';
    const materialText = materials === 'included' ? 'consumables included' : 'you supply components';

    setAiReport(
      `AI Cost Analysis: Standard quotation mapped for ${catName} in operating location. ` +
      `The task is flagged as "${scaleText}" under "${urgencyText}" parameters, covering ${materialText}. ` +
      `Estimated dispatch budget set at ₹${total} (actual quotes may adjust slightly depending on on-site coordination).`
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      
      {/* Parameter Selection panel */}
      <div className="lg:col-span-3 rounded-3xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-5 sm:p-6 space-y-5 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
            <Calculator className="h-4.5 w-4.5" />
          </div>
          <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">AI Service Cost Calculator</h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5">
          {/* Category */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 mb-1.5">1. Service Category</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full neumorphic-input text-xs appearance-none"
            >
              {CATEGORIES.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
            <span className="text-[10px] text-slate-500 mt-1 block italic truncate">
              {BASE_RATES[category]?.desc}
            </span>
          </div>

          {/* Scale of Work */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 mb-1.5">2. Scope of Work</label>
            <div className="grid grid-cols-3 gap-1 bg-navy-950 p-1.5 rounded-xl border border-white/5 shadow-neumorphic-pressed">
              {['small', 'medium', 'large'].map(s => {
                const isActive = scale === s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setScale(s)}
                    className={`rounded-lg py-1.5 text-[9px] font-bold uppercase transition-all capitalize ${
                      isActive 
                        ? 'bg-cyan-500 text-navy-950 shadow-md' 
                        : 'text-slate-500 hover:text-slate-350'
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Urgency */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 mb-1.5">3. Urgency Tier</label>
            <select
              value={urgency}
              onChange={(e) => setUrgency(e.target.value)}
              className="w-full neumorphic-input text-xs appearance-none"
            >
              <option value="normal">Normal (Within 2-3 Days)</option>
              <option value="urgent">Urgent (Within 24 Hours) [+30%]</option>
              <option value="emergency">Emergency (Within 2 Hours) [+70%]</option>
            </select>
          </div>

          {/* Distance */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 mb-1.5">4. Distance Zone</label>
            <select
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              className="w-full neumorphic-input text-xs appearance-none"
            >
              <option value="near">Under 5 km (₹50 commute)</option>
              <option value="mid">5 - 15 km (₹150 commute)</option>
              <option value="far">Over 15 km (₹300 commute)</option>
            </select>
          </div>

          {/* Materials */}
          <div className="sm:col-span-2">
            <label className="block text-[10px] font-bold text-slate-400 mb-1.5">5. Spare Parts & Materials</label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setMaterials('included')}
                className={`rounded-xl border p-2.5 text-left transition-all ${
                  materials === 'included'
                    ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400 shadow-cyan-glow'
                    : 'border-white/5 bg-navy-950/20 text-slate-400 hover:bg-navy-800'
                }`}
              >
                <div className="text-xs font-bold flex items-center gap-1.5">
                  {materials === 'included' && <Check className="h-3.5 w-3.5" />} Included
                </div>
                <span className="text-[9px] block text-slate-550 mt-0.5 font-normal">Technician supplies all spare parts</span>
              </button>

              <button
                type="button"
                onClick={() => setMaterials('excluded')}
                className={`rounded-xl border p-2.5 text-left transition-all ${
                  materials === 'excluded'
                    ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400 shadow-cyan-glow'
                    : 'border-white/5 bg-navy-950/20 text-slate-400 hover:bg-navy-800'
                }`}
              >
                <div className="text-xs font-bold flex items-center gap-1.5">
                  {materials === 'excluded' && <Check className="h-3.5 w-3.5" />} Excluded
                </div>
                <span className="text-[9px] block text-slate-550 mt-0.5 font-normal">You supply spare parts directly</span>
              </button>
            </div>
          </div>
        </div>

        {/* AI report summary */}
        {aiReport && (
          <div className="rounded-2xl border border-white/5 bg-navy-950/60 p-3.5 space-y-1 shadow-inner">
            <span className="text-[9px] font-bold text-cyan-400 flex items-center gap-1">
              <FileText className="h-3.5 w-3.5" /> AI PRICE ASSESSMENT
            </span>
            <p className="text-[11px] text-slate-450 leading-relaxed font-normal">
              {aiReport}
            </p>
          </div>
        )}

      </div>

      {/* Receipt Panel */}
      {estimate && (
        <div className="lg:col-span-2 rounded-3xl border border-white/5 bg-navy-950 backdrop-blur-xl p-5 sm:p-6 flex flex-col justify-between shadow-2xl">
          
          <div className="space-y-4">
            <div className="border-b border-white/5 pb-3">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">PRICE SHEET</span>
              <h4 className="text-sm font-black text-white">Itemized Quotation</h4>
            </div>

            {/* Rows */}
            <div className="space-y-2.5 text-xs font-medium">
              <div className="flex justify-between text-slate-400">
                <span>Base Labor Fee</span>
                <span className="text-slate-200">₹{estimate.labor}</span>
              </div>
              {estimate.surcharge > 0 && (
                <div className="flex justify-between text-slate-400">
                  <span className="flex items-center gap-1">SOS Surcharge <AlertCircle className="h-3.5 w-3.5 text-amber-500" /></span>
                  <span className="text-amber-450">+₹{estimate.surcharge}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-400">
                <span>Commute & Travel</span>
                <span className="text-slate-200">₹{estimate.travel}</span>
              </div>
              {estimate.materials > 0 && (
                <div className="flex justify-between text-slate-400">
                  <span>Parts & Consumables</span>
                  <span className="text-slate-200">₹{estimate.materials}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-500 border-t border-dashed border-white/5 pt-2">
                <span>Convenience platform fee</span>
                <span className="text-slate-400">₹{estimate.platform}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>GST (18% Service Tax)</span>
                <span className="text-slate-400">₹{estimate.gst}</span>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/5 mt-6 space-y-4">
            <div className="flex justify-between items-baseline">
              <span className="text-xs font-bold text-slate-400 uppercase">Estimated Total</span>
              <span className="text-2xl font-black text-cyan-400 text-glow-cyan">₹{estimate.total}</span>
            </div>
            
            <button
              onClick={() => onBookWithEstimate(category, estimate.total)}
              className="w-full clay-btn-cyan py-3 text-xs font-black text-navy-950 shadow-cyan-glow flex items-center justify-center gap-1.5"
            >
              Schedule with AI Quotation <ArrowRight className="h-4 w-4" />
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
