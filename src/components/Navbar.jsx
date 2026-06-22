import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Wrench, 
  Bell, 
  Settings, 
  LogOut, 
  User, 
  Shield, 
  Activity, 
  Database,
  Trash2,
  Lock
} from 'lucide-react';

export default function Navbar({ onOpenAuth, onOpenRegister }) {
  const { 
    currentUser, 
    logout, 
    notifications, 
    clearNotifications, 
    switchUserRole, 
    apiKeys, 
    updateSettings 
  } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettingsDrawer, setShowSettingsDrawer] = useState(false);

  // States for API keys edit
  const [geminiKey, setGeminiKey] = useState(apiKeys.geminiKey || '');
  const [supabaseUrl, setSupabaseUrl] = useState(apiKeys.supabaseUrl || '');
  const [supabaseKey, setSupabaseKey] = useState(apiKeys.supabaseKey || '');

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleSaveSettings = (e) => {
    e.preventDefault();
    updateSettings({
      geminiKey,
      supabaseUrl,
      supabaseKey
    });
    setShowSettingsDrawer(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-navy-950/60 backdrop-blur-xl shadow-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo Branding */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-400 to-emerald-400 text-navy-950 shadow-cyan-glow group-hover:scale-105 transition-all">
            <Wrench className="h-5.5 w-5.5" />
          </div>
          <div>
            <span className="text-gradient-cyan-emerald text-xl font-black tracking-tight block text-glow-cyan">
              Skilled Worker Connect
            </span>
            <div className="text-[9px] font-bold tracking-widest text-cyan-400/80 uppercase">
              NEXT-GEN AI PORTAL
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          
          {/* Persona quick switch badge */}
          {currentUser && (
            <div className="hidden items-center gap-1.5 rounded-xl bg-navy-900 border border-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300 shadow-neumorphic-pressed md:flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500"></span>
              </span>
              Mode: <span className="capitalize text-cyan-400">{currentUser.role}</span>
            </div>
          )}

          {/* Notifications */}
          {currentUser && (
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative rounded-xl bg-navy-900 text-slate-400 hover:text-slate-200 p-2 shadow-neumorphic-button active:shadow-neumorphic-pressed transition-all"
                aria-label="Toggle notifications"
              >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-[10px] font-black text-navy-950 shadow-md">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-2.5 w-80 rounded-2xl border border-white/10 bg-navy-900/90 p-4 shadow-2xl backdrop-blur-xl z-50">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-bold text-slate-200 text-xs tracking-wide">NOTIFICATIONS</h3>
                    {notifications.length > 0 && (
                      <button 
                        onClick={clearNotifications}
                        className="text-[10px] text-slate-500 hover:text-slate-300 flex items-center gap-1"
                      >
                        <Trash2 className="h-3 w-3" /> Clear All
                      </button>
                    )}
                  </div>
                  <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
                    {notifications.length === 0 ? (
                      <p className="py-6 text-center text-xs text-slate-500">No new alerts received</p>
                    ) : (
                      notifications.map(n => (
                        <div key={n.id} className="rounded-xl bg-navy-950/50 p-2.5 border border-white/5">
                          <p className="text-xs text-slate-300 leading-normal">{n.text}</p>
                          <span className="mt-1 block text-[9px] text-slate-500 font-mono">{n.time}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Dev & API Settings */}
          <button 
            onClick={() => setShowSettingsDrawer(true)}
            className="rounded-xl bg-navy-900 text-slate-400 hover:text-slate-200 p-2 shadow-neumorphic-button active:shadow-neumorphic-pressed transition-all"
            aria-label="Settings panel"
          >
            <Settings className="h-5 w-5" />
          </button>

          {/* Authentication Panel */}
          {currentUser ? (
            <div className="flex items-center gap-3 border-l border-white/10 pl-3">
              <div className="hidden text-right lg:block">
                <p className="text-xs font-black text-slate-200">{currentUser.name}</p>
                <p className="text-[10px] text-slate-500 font-bold capitalize">{currentUser.role}</p>
              </div>
              <img 
                src={currentUser.avatar} 
                alt={currentUser.name} 
                className="h-9 w-9 rounded-full object-cover border border-cyan-500/20 shadow-cyan-glow"
              />
              <button 
                onClick={logout}
                className="rounded-xl p-2 text-slate-500 hover:text-red-400 transition-all"
                title="Logout"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button 
                onClick={onOpenAuth}
                className="rounded-xl bg-navy-900 text-slate-300 px-4 py-2 text-xs font-semibold shadow-neumorphic-button hover:text-white transition-all"
              >
                Sign In
              </button>
              <button 
                onClick={onOpenRegister}
                className="clay-btn-emerald px-4 py-2 text-xs font-bold text-navy-950"
              >
                Join as Worker
              </button>
            </div>
          )}

        </div>
      </div>

      {/* Settings & Role Controller Drawer */}
      {showSettingsDrawer && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm" onClick={() => setShowSettingsDrawer(false)} />
          <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
            <div className="pointer-events-auto w-screen max-w-md">
              <div className="flex h-full flex-col overflow-y-scroll bg-navy-900/95 border-l border-white/5 shadow-2xl p-6 backdrop-blur-xl">
                
                {/* Header */}
                <div className="flex items-center justify-between pb-5 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-cyan-400 animate-pulse" />
                    <h2 className="text-base font-black text-slate-100 tracking-wide">SaaS Control Center</h2>
                  </div>
                  <button 
                    onClick={() => setShowSettingsDrawer(false)}
                    className="rounded-lg p-1 text-slate-400 hover:bg-navy-800 hover:text-slate-200"
                  >
                    ✕
                  </button>
                </div>

                {/* Developer Persona Quick Switching */}
                <div className="py-5 border-b border-white/5">
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Shield className="h-4 w-4 text-cyan-400" /> Platform Persona Emulator
                  </h3>
                  <p className="mb-4 text-[11px] text-slate-500 leading-normal">
                    Demonstrate and test target dashboards instantly. Jump between client search interfaces, technician job list boards, and administration desks.
                  </p>
                  
                  <div className="grid grid-cols-3 gap-2">
                    <button 
                      onClick={() => { switchUserRole('user'); setShowSettingsDrawer(false); }}
                      className={`rounded-xl border p-3 text-center transition-all ${
                        currentUser?.role === 'user' 
                          ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400 font-bold shadow-cyan-glow' 
                          : 'border-white/5 bg-navy-950/40 text-slate-400 hover:bg-navy-800'
                      }`}
                    >
                      <User className="mx-auto mb-1.5 h-4 w-4" />
                      <span className="text-[10px] block">Customer</span>
                    </button>
                    <button 
                      onClick={() => { switchUserRole('worker'); setShowSettingsDrawer(false); }}
                      className={`rounded-xl border p-3 text-center transition-all ${
                        currentUser?.role === 'worker' 
                          ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400 font-bold shadow-cyan-glow' 
                          : 'border-white/5 bg-navy-950/40 text-slate-400 hover:bg-navy-800'
                      }`}
                    >
                      <Wrench className="mx-auto mb-1.5 h-4 w-4" />
                      <span className="text-[10px] block">Worker</span>
                    </button>
                    <button 
                      onClick={() => { switchUserRole('admin'); setShowSettingsDrawer(false); }}
                      className={`rounded-xl border p-3 text-center transition-all ${
                        currentUser?.role === 'admin' 
                          ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400 font-bold shadow-cyan-glow' 
                          : 'border-white/5 bg-navy-950/40 text-slate-400 hover:bg-navy-800'
                      }`}
                    >
                      <Shield className="mx-auto mb-1.5 h-4 w-4" />
                      <span className="text-[10px] block">Admin</span>
                    </button>
                  </div>
                </div>

                {/* API Key & Database Settings */}
                <form onSubmit={handleSaveSettings} className="py-5 space-y-4 flex-1">
                  <div>
                    <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <Database className="h-4 w-4 text-emerald-400" /> Database & AI Settings
                    </h3>
                    <p className="text-[11px] text-slate-500 leading-normal">
                      Connect your production database environment. By default, high-fidelity local state synchronizer is running.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1 flex items-center justify-between">
                        <span>Gemini API Key</span>
                        <span className="text-[9px] text-slate-500 flex items-center gap-0.5"><Lock className="h-2.5 w-2.5" /> Client Encrypted</span>
                      </label>
                      <input 
                        type="password" 
                        value={geminiKey}
                        onChange={(e) => setGeminiKey(e.target.value)}
                        placeholder="AI recommend API credentials..."
                        className="w-full neumorphic-input text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">Supabase DB URL</label>
                      <input 
                        type="text" 
                        value={supabaseUrl}
                        onChange={(e) => setSupabaseUrl(e.target.value)}
                        placeholder="https://your-project.supabase.co"
                        className="w-full neumorphic-input text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">Supabase Anon Key</label>
                      <input 
                        type="password" 
                        value={supabaseKey}
                        onChange={(e) => setSupabaseKey(e.target.value)}
                        placeholder="eyJhbGci..."
                        className="w-full neumorphic-input text-xs"
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <button 
                      type="submit"
                      className="w-full clay-btn-cyan py-3 text-xs font-black text-navy-950 tracking-wider uppercase"
                    >
                      Save Configurations
                    </button>
                  </div>
                </form>

                {/* Footer credit */}
                <div className="pt-4 border-t border-white/5 text-center">
                  <span className="text-[10px] text-slate-600 font-mono">Skilled Worker Connect v1.2.0</span>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}

    </header>
  );
}
