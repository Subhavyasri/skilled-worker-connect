import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, MessageSquare, Send, ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';

export default function AISmartAssistant({ onSelectWorker }) {
  const { workers } = useApp();
  const [query, setQuery] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const keywordMapping = [
    { category: 'plumber', words: ['pipe', 'leak', 'water', 'tap', 'flush', 'sink', 'drain', 'basin', 'leakage', 'plumbing', 'నల్లా', 'పైపులు'] },
    { category: 'electrician', words: ['fan', 'wire', 'switch', 'board', 'fuse', 'light', 'shock', 'electric', 'inverter', 'wiring', 'కరెంట్', 'షాక్'] },
    { category: 'mechanic', words: ['bike', 'car', 'scooter', 'vehicle', 'engine', 'oil', 'puncture', 'clutch', 'brake', 'mechanic', 'బండి', 'రిపేర్'] },
    { category: 'carpenter', words: ['wood', 'bed', 'door', 'table', 'chair', 'cupboard', 'latch', 'hinge', 'carpenter', 'చెక్క', 'మంచం', 'తలుపు'] },
    { category: 'furniture_repair', words: ['sofa', 'cushion', 'hydraulic', 'furniture', 'cabinet', 'wardrobe', 'అలమరా', 'సోఫా'] },
    { category: 'cleaner', words: ['clean', 'sweep', 'mop', 'wash', 'grease', 'dust', 'bathroom', 'kitchen', 'శుభ్రం', 'కడగడం', 'జాడింపు'] },
    { category: 'painter', words: ['paint', 'color', 'stencil', 'texture', 'wall', 'putty', 'రంగులు', 'సున్నం'] },
    { category: 'construction', words: ['brick', 'cement', 'mason', 'construction', 'plaster', 'wall construction', 'మేస్త్రీ', 'ఇటుకలు'] },
    { category: 'household_service', words: ['maid', 'cook', 'vessel', 'dish', 'clothes', 'washing', 'helper', 'పనిమనిషి', 'గిన్నెలు', 'బట్టలు'] }
  ];

  const handleAskAI = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsAnalyzing(true);
    setRecommendations([]);

    setTimeout(() => {
      const parsedQuery = query.toLowerCase();
      let matchedCategories = [];

      // Extract matched categories from query
      keywordMapping.forEach(mapping => {
        const matches = mapping.words.filter(word => parsedQuery.includes(word));
        if (matches.length > 0) {
          matchedCategories.push({ category: mapping.category, count: matches.length });
        }
      });

      // Score matching
      let scoredWorkers = workers.map(worker => {
        let score = 0;
        let reasons = [];

        // 1. Category Matching
        const catMatch = matchedCategories.find(c => c.category === worker.category);
        if (catMatch) {
          score += 50 + (catMatch.count * 5);
          reasons.push(`Specializes in ${CATEGORIES.find(c => c.id === worker.category)?.name}`);
        }

        // 2. Keyword check
        let wordMatchesInBio = 0;
        const workerBioLower = worker.about.toLowerCase();
        keywordMapping.forEach(mapping => {
          mapping.words.forEach(word => {
            if (workerBioLower.includes(word)) {
              wordMatchesInBio++;
            }
          });
        });
        if (wordMatchesInBio > 0) {
          score += Math.min(wordMatchesInBio * 3, 15);
          reasons.push(`Bio details match problem keywords`);
        }

        // 3. Rating
        if (worker.rating) {
          score += Math.round(worker.rating * 4);
          if (worker.rating >= 4.7) {
            reasons.push(`Highly rated (${worker.rating}★)`);
          }
        }

        // 4. Experience
        score += Math.min(worker.experience * 0.8, 10);
        if (worker.experience >= 8) {
          reasons.push(`Senior expert (${worker.experience} yrs)`);
        }

        // 5. Verification status
        if (worker.verified) {
          score += 5;
          reasons.push(`Verified background`);
        }

        if (worker.availabilityStatus === 'available') {
          score += 5;
        }

        return {
          ...worker,
          aiScore: score,
          aiReasons: reasons.slice(0, 2)
        };
      });

      if (matchedCategories.length > 0) {
        scoredWorkers = scoredWorkers.filter(w => w.aiScore > 30);
      }

      scoredWorkers.sort((a, b) => b.aiScore - a.aiScore);
      setRecommendations(scoredWorkers.slice(0, 3));
      setIsAnalyzing(false);
    }, 1200);
  };

  return (
    <div className="rounded-3xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-5 sm:p-6 space-y-5 shadow-2xl">
      
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 shadow-cyan-glow">
          <Sparkles className="h-5 w-5 animate-pulse" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">AI Standby Recommendation Desk</h3>
          <p className="text-[10px] text-slate-500 font-semibold uppercase">Describe coordinates & issues in simple language</p>
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleAskAI} className="flex gap-2">
        <div className="relative flex-1">
          <MessageSquare className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-550" />
          <input 
            type="text"
            required
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Toilet pipeline water leaking constant, or need fan wiring switchboard fixed..."
            className="w-full neumorphic-input pl-10.5 text-xs pr-4 shadow-neumorphic-pressed"
          />
        </div>
        <button
          type="submit"
          disabled={isAnalyzing}
          className="clay-btn-cyan px-5 py-2.5 text-xs font-black text-navy-950 shadow-cyan-glow flex items-center justify-center shrink-0 disabled:opacity-40"
        >
          {isAnalyzing ? 'Analyzing...' : <Send className="h-4.5 w-4.5" />}
        </button>
      </form>

      {/* Futuristic skeleton loaders */}
      {isAnalyzing && (
        <div className="space-y-3.5 pt-3.5 border-t border-white/5">
          <div className="flex justify-between items-center text-[10px] font-bold text-slate-600 animate-pulse">
            <span>RUNNING NLP EXTRACTIONS...</span>
          </div>
          
          {/* Mock shimmer cards loading skeletons */}
          {[1, 2].map(idx => (
            <div key={idx} className="rounded-2xl border border-white/5 bg-navy-950/40 p-4 flex justify-between items-center gap-4">
              <div className="flex gap-3 items-center flex-1">
                <div className="h-10 w-10 rounded-xl shimmer-card shrink-0" />
                <div className="space-y-2 flex-1">
                  <div className="h-3 w-1/3 shimmer-card rounded" />
                  <div className="h-2 w-1/2 shimmer-card rounded" />
                </div>
              </div>
              <div className="h-8 w-24 rounded-xl shimmer-card shrink-0" />
            </div>
          ))}
        </div>
      )}

      {/* Recommendations Output */}
      {recommendations.length > 0 && !isAnalyzing && (
        <div className="space-y-3 pt-4 border-t border-white/5">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest block">AI Match Ranks</span>
            <span className="text-[9px] text-slate-500 font-bold uppercase">Top {recommendations.length} Profiles</span>
          </div>

          <div className="space-y-3">
            {recommendations.map(worker => (
              <div 
                key={worker.id} 
                className="group relative overflow-hidden rounded-2xl border border-white/5 bg-navy-950/40 p-4 hover:bg-navy-950/80 hover:border-cyan-500/20 transition-all flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between shadow-md"
              >
                {/* Worker summary */}
                <div className="flex gap-3.5 items-center">
                  <img 
                    src={worker.profilePhoto} 
                    alt={worker.name} 
                    className="h-12 w-12 rounded-xl object-cover border border-white/10"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-bold text-sm text-slate-200">{worker.name}</h4>
                      <span className="text-[10px] text-slate-500">| {CATEGORIES.find(c => c.id === worker.category)?.name}</span>
                    </div>
                    
                    {/* Score badge & Reasons */}
                    <div className="mt-1.5 flex flex-wrap gap-1 items-center">
                      <span className="clay-indicator-cyan px-2 py-0.5 text-[9px] font-black text-navy-950 mr-1.5">
                        Score: {worker.aiScore}%
                      </span>
                      {worker.aiReasons.map((reason, idx) => (
                        <span key={idx} className="inline-flex items-center text-[9px] text-slate-500 gap-1 font-medium">
                          • {reason}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Match CTA */}
                <button
                  type="button"
                  onClick={() => onSelectWorker(worker)}
                  className="w-full sm:w-auto rounded-xl bg-navy-900 border border-white/5 hover:border-cyan-500/20 text-slate-400 hover:text-cyan-400 px-3.5 py-2 text-xs font-bold shadow-neumorphic-button active:shadow-neumorphic-pressed transition-all shrink-0 flex items-center justify-center gap-1"
                >
                  Schedule Profile <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
