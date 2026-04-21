
import { GlassCard } from '../components/GlassCard';
import { Eye, EyeOff, Shield, Sliders, Smartphone, Palette } from 'lucide-react';
import { useState } from 'react';

export function Settings() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-700">
      <header className="space-y-4">
          <span className="text-primary font-bold text-xs uppercase tracking-[0.2em] block">System Parameters</span>
          <h1 className="text-5xl font-black tracking-tighter text-white">Settings</h1>
          <p className="text-slate-400 text-lg leading-relaxed">Precision calibration for autonomous deployment. Coordinate swarm behavior and interface aesthetics.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <GlassCard title="Interface Logic" icon={<Palette className="size-4" />}>
              <div className="space-y-6">
                   <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                       <span className="text-sm font-medium">Nocturnal Mode (Dark)</span>
                       <button 
                        onClick={() => setDarkMode(!darkMode)}
                        className={`w-12 h-6 rounded-full p-1 transition-all duration-300 ${darkMode ? 'bg-primary' : 'bg-slate-800'}`}
                       >
                           <div className={`size-4 bg-white rounded-full transform transition-all ${darkMode ? 'translate-x-6' : 'translate-x-0'}`} />
                       </button>
                   </div>
                   <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                       <span className="text-sm font-medium">Liquid Blur Effects</span>
                       <button className="w-12 h-6 rounded-full p-1 bg-primary">
                           <div className="size-4 bg-white rounded-full translate-x-6" />
                       </button>
                   </div>
                   <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                       <span className="text-sm font-medium">Telemetry Animation</span>
                       <button className="w-12 h-6 rounded-full p-1 bg-primary">
                           <div className="size-4 bg-white rounded-full translate-x-6" />
                       </button>
                   </div>
              </div>
          </GlassCard>

          <GlassCard title="Security Protocols" icon={<Shield className="size-4" />}>
              <div className="space-y-6">
                   <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                       <span className="text-sm font-medium">Neural Identity Link</span>
                       <button className="p-2 glass-panel rounded-lg text-primary"><Eye className="size-4" /></button>
                   </div>
                   <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                       <span className="text-sm font-medium">Quantum Encryption</span>
                       <button className="p-2 glass-panel rounded-lg text-slate-500"><EyeOff className="size-4" /></button>
                   </div>
                   <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                       <span className="text-sm font-medium">Emergency Signal</span>
                       <span className="text-[10px] font-black uppercase text-primary">Active</span>
                   </div>
              </div>
          </GlassCard>

          <GlassCard title="Autonomous Limits" icon={<Sliders className="size-4" />} className="col-span-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 py-4">
                  <div className="space-y-6">
                      <div className="flex justify-between items-baseline">
                          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Max Flight Radius</span>
                          <span className="text-lg font-black text-white">4.2km</span>
                      </div>
                      <input type="range" className="w-full h-1 bg-white/10 rounded-full appearance-none accent-primary" />
                  </div>
                  <div className="space-y-6">
                      <div className="flex justify-between items-baseline">
                          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Battery Safety Reserve</span>
                          <span className="text-lg font-black text-white">20%</span>
                      </div>
                      <input type="range" className="w-full h-1 bg-white/10 rounded-full appearance-none accent-secondary" />
                  </div>
              </div>
          </GlassCard>

          <div className="col-span-full flex justify-end gap-4 mt-8">
              <button className="px-10 py-4 bg-white/5 hover:bg-white/10 text-white rounded-full font-black text-xs uppercase tracking-widest transition-all">Reset Factory Defaults</button>
              <button className="px-10 py-4 bg-primary text-background rounded-full font-black text-xs uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all">Save Parameters</button>
          </div>
      </div>
    </div>
  );
}
