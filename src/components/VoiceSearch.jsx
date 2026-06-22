import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Globe, Sparkles, HelpCircle } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';

// Dictionary mapping Telugu phrases to search categories and keywords
const TELUGU_DICTIONARY = [
  { keywords: ['ప్లంబర్', 'నల్లా', 'లీక్', 'పైపు', 'కుళాయి', 'వాటర్'], category: 'plumber', english: 'Plumber / Leakage Repair' },
  { keywords: ['కరెంట్', 'ఎలక్ట్రీషియన్', 'ఫ్యాన్', 'బోర్డు', 'లైట్', 'షాక్', 'వైరింగ్'], category: 'electrician', english: 'Electrician / Wiring' },
  { keywords: ['బండి', 'కారు', 'బైక్', 'రిపేర్', 'ఇంజిన్', 'పంక్చర్', 'మెకానిక్'], category: 'mechanic', english: 'Mechanic / Vehicle Service' },
  { keywords: ['చెక్క', 'మంచం', 'తలుపు', 'కుర్చీ', 'మేజా', 'పీట', 'కార్పెంటర్'], category: 'carpenter', english: 'Carpenter / Woodwork' },
  { keywords: ['సోఫా', 'ఫర్నిచర్', 'అలమరా', 'డైనింగ్'], category: 'furniture_repair', english: 'Furniture Repair' },
  { keywords: ['రంగులు', 'సున్నం', 'గోడలు', 'పెయింట్', 'పెయింటర్'], category: 'painter', english: 'Painter / Wall Coating' },
  { keywords: ['క్లీనింగ్', 'శుభ్రం', 'కడగడం', 'జాడించడం', 'క్లీనర్', 'తుడవడం'], category: 'cleaner', english: 'Cleaner / House Cleaning' },
  { keywords: ['సిమెంట్', 'ఇటుక', 'కట్టడం', 'మేస్త్రీ', 'కూలి', 'గోడ కట్టడం'], category: 'construction', english: 'Mason / Construction' },
  { keywords: ['వంట', 'హోటల్', 'సర్వర్', 'మెస్', 'సహాయకుడు', 'పనిమనిషి'], category: 'household_service', english: 'Household Help / Cook' }
];

const PRESETS = [
  { phrase: 'నల్లా లీక్ అవుతోంది', category: 'plumber', meaning: 'Tap is leaking' },
  { phrase: 'ఫ్యాన్ తిరగడం లేదు', category: 'electrician', meaning: 'Fan is not rotating' },
  { phrase: 'ఇల్లు శుభ్రం చేయాలి', category: 'cleaner', meaning: 'Need house cleaning' },
  { phrase: 'మంచం కోళ్ళు విరిగిపోయాయి', category: 'carpenter', meaning: 'Bed legs are broken' }
];

export default function VoiceSearch({ onSearchMatch }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [recognizedCategory, setRecognizedCategory] = useState(null);
  const [translationText, setTranslationText] = useState('');
  const [supportsSpeech, setSupportsSpeech] = useState(true);
  const [showPresets, setShowPresets] = useState(false);

  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSupportsSpeech(false);
      return;
    }

    const rec = new SpeechRecognition();
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang = 'te-IN'; // Telugu (India)

    rec.onstart = () => {
      setIsListening(true);
      setTranscript('Listening in Telugu... Speak now.');
      setRecognizedCategory(null);
      setTranslationText('');
    };

    rec.onerror = (event) => {
      console.error(event.error);
      setTranscript(`Voice input error: ${event.error}`);
      setIsListening(false);
    };

    rec.onend = () => {
      setIsListening(false);
    };

    rec.onresult = (event) => {
      const speechToText = event.results[0][0].transcript;
      setTranscript(speechToText);
      parseTeluguSpeech(speechToText);
    };

    recognitionRef.current = rec;
  }, []);

  const startListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (err) {
        recognitionRef.current.stop();
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const parseTeluguSpeech = (text) => {
    if (!text) return;
    const textLower = text.toLowerCase();
    let matchedCategory = null;
    let matchedEnglish = '';

    for (const entry of TELUGU_DICTIONARY) {
      const matchFound = entry.keywords.some(kw => textLower.includes(kw));
      if (matchFound) {
        matchedCategory = entry.category;
        matchedEnglish = entry.english;
        break;
      }
    }

    if (matchedCategory) {
      setRecognizedCategory(matchedCategory);
      setTranslationText(`Translated: ${matchedEnglish}`);
      onSearchMatch(matchedCategory, text);
    } else {
      setRecognizedCategory(null);
      setTranslationText('Phrase not mapped. Try basic coordinates keywords.');
      onSearchMatch('', text);
    }
  };

  const triggerPreset = (preset) => {
    setTranscript(preset.phrase);
    setTranslationText(`Simulating translation: "${preset.meaning}"`);
    setRecognizedCategory(preset.category);
    onSearchMatch(preset.category, preset.phrase);
  };

  return (
    <div className="rounded-2xl border border-white/5 bg-navy-900/40 backdrop-blur-xl p-4.5 space-y-4 shadow-xl">
      
      {/* Header Info */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-cyan-400" />
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Telugu Voice Assistant</h3>
        </div>
        <button 
          onClick={() => setShowPresets(!showPresets)}
          className="text-[9px] font-extrabold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 uppercase"
        >
          <HelpCircle className="h-3.5 w-3.5" /> Simulation
        </button>
      </div>

      {/* Voice Control Row */}
      <div className="flex gap-4 items-center">
        {/* Mic Circle */}
        <div className="relative">
          {isListening && (
            <>
              <div className="absolute inset-0 rounded-full bg-red-500/30 mic-wave" />
              <div className="absolute inset-0 rounded-full bg-red-500/20 mic-wave" style={{ animationDelay: '0.6s' }} />
            </>
          )}
          <button 
            type="button"
            onClick={isListening ? stopListening : startListening}
            className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border transition-all focus:outline-none shadow-md ${
              isListening 
                ? 'border-red-500 bg-red-500/10 text-red-500' 
                : 'border-white/5 bg-navy-800 text-cyan-400 hover:text-white shadow-neumorphic-button active:shadow-neumorphic-pressed'
            }`}
            title={isListening ? 'Stop recording' : 'Start Telugu Voice Search'}
          >
            {isListening ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
          </button>
        </div>

        {/* Translation Speech Bubble */}
        <div className="flex-1 rounded-xl bg-navy-950/60 border border-white/5 p-3.5 min-h-[56px] flex flex-col justify-center shadow-neumorphic-pressed">
          {transcript ? (
            <div className="space-y-1">
              <span className="block text-xs text-slate-250 font-bold italic">"{transcript}"</span>
              {translationText && (
                <div className="flex items-center gap-1 text-[10px] text-cyan-400 font-extrabold tracking-wider uppercase">
                  <Sparkles className="h-3 w-3 shadow-cyan-glow" />
                  <span>{translationText}</span>
                </div>
              )}
            </div>
          ) : (
            <span className="text-xs text-slate-500 font-normal">
              {supportsSpeech 
                ? 'Activate microphone and speak in Telugu (e.g. "నల్లా లీక్ అవుతోంది" / "రంగులు కావాలి")' 
                : 'Microphone permission blocked. Simulate speech phrases below:'}
            </span>
          )}
        </div>
      </div>

      {/* Presets List */}
      {(showPresets || !supportsSpeech) && (
        <div className="pt-2 border-t border-white/5">
          <p className="text-[9px] font-bold uppercase tracking-wider text-slate-500 mb-2">Select mock Telugu query to test:</p>
          <div className="grid grid-cols-2 gap-2.5">
            {PRESETS.map((p, idx) => (
              <button 
                key={idx}
                type="button"
                onClick={() => triggerPreset(p)}
                className="rounded-xl border border-white/5 bg-navy-950/20 p-2.5 text-left hover:border-cyan-500/25 hover:bg-navy-950 transition-all text-xs"
              >
                <span className="block font-bold text-slate-350 truncate">{p.phrase}</span>
                <span className="block text-[9px] text-slate-550 italic mt-0.5 font-normal">({p.meaning})</span>
              </button>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
