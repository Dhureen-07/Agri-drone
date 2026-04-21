
import { GlassCard } from '../components/GlassCard';
import { Play, Square, Pause, ShieldCheck, Zap, Crosshair, Heart, Droplets, Radio, Activity } from 'lucide-react';
import { MissionStatus, MISSION_PHASES } from '../data/simulator';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { AnimatedNumber } from '../components/AnimatedNumber';

interface MissionControlProps {
  missionStatus: MissionStatus;
  isMissionActive: boolean;
  isPaused: boolean;
  onStart: () => void;
  onStop: () => void;
  onPause: () => void;
  onResume: () => void;
}

export function MissionControl({ 
  missionStatus, 
  isMissionActive, 
  isPaused, 
  onStart, 
  onStop,
  onPause,
  onResume
}: MissionControlProps) {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 max-w-6xl mx-auto">
      <header className="flex flex-col items-center text-center gap-4 mb-20">
        <div className="flex items-center gap-3 mb-2 px-4 py-1 rounded-full bg-white/5 border border-white/10">
            <Radio className="size-3 text-primary animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/80">Command Uplink: Secure</span>
        </div>
        <h1 className="text-6xl font-black tracking-tighter text-white">Mission Command</h1>
        <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium leading-relaxed">
          Autonomous swarm synchronization and spatial mapping calibration. 
          Manual override protocols are currently <span className="text-white">standby</span>.
        </p>
      </header>

      {/* Real-time Metrics Section (Requested) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <GlassCard className="p-6">
              <div className="flex items-center gap-4 mb-4">
                  <div className="size-10 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Heart className="size-5 text-primary" />
                  </div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Vitality</p>
              </div>
              <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl font-black"><AnimatedNumber value={missionStatus.cropHealth} /></span>
                  <span className="text-xs text-slate-600 font-bold">%</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden relative">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${missionStatus.cropHealth}%` }}
                    className="h-full bg-primary/60 relative"
                  >
                      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                  </motion.div>
              </div>
          </GlassCard>
          <GlassCard className="p-6">
              <div className="flex items-center gap-4 mb-4">
                  <div className="size-10 rounded-xl bg-secondary/20 flex items-center justify-center">
                    <Droplets className="size-5 text-secondary" />
                  </div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Hydration</p>
              </div>
              <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl font-black"><AnimatedNumber value={missionStatus.soilMoisture} /></span>
                  <span className="text-xs text-slate-600 font-bold">%</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden relative">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${missionStatus.soilMoisture}%` }}
                    className="h-full bg-secondary/60 relative"
                  >
                      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                  </motion.div>
              </div>
          </GlassCard>
          <GlassCard className="p-6">
              <div className="flex items-center gap-4 mb-4">
                  <div className="size-10 rounded-xl bg-white/5 flex items-center justify-center">
                    <Zap className="size-5 text-white/40" />
                  </div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Battery</p>
              </div>
              <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl font-black">84</span>
                  <span className="text-xs text-slate-600 font-bold">%</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden relative">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '84%' }}
                    className="h-full bg-white/20 relative"
                  >
                      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
                  </motion.div>
              </div>
          </GlassCard>
          <GlassCard className="p-6">
              <div className="flex items-center gap-4 mb-4">
                  <div className="size-10 rounded-xl bg-white/5 flex items-center justify-center">
                    <Activity className="size-5 text-white/40" />
                  </div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Swarm Count</p>
              </div>
              <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black">12</span>
                  <span className="text-xs text-slate-600 font-bold">DRONES</span>
              </div>
          </GlassCard>
      </div>

      <div className="flex justify-center gap-6 py-8">
        {!isMissionActive ? (
          <button 
            onClick={onStart}
            className="group px-12 py-6 bg-primary text-background rounded-full font-black text-sm uppercase tracking-[0.3em] shadow-[0_20px_50px_rgba(34,197,94,0.3)] hover:scale-105 active:scale-95 transition-all flex items-center gap-4"
          >
            <Play className="size-5 fill-current" />
            Initialize Mission Swarm
          </button>
        ) : (
          <>
            {!isPaused ? (
              <button 
                onClick={onPause}
                className="px-10 py-6 glass-panel border-warning/20 text-warning rounded-full font-black text-xs uppercase tracking-[0.2em] hover:bg-warning/10 active:scale-95 transition-all flex items-center gap-4 shadow-[0_15px_40px_rgba(250,204,21,0.1)]"
              >
                <div className="size-2 rounded-full bg-warning animate-pulse" />
                Pause Routine
              </button>
            ) : (
              <button 
                onClick={onResume}
                className="px-10 py-6 bg-secondary text-white rounded-full font-black text-xs uppercase tracking-[0.2em] shadow-[0_20px_50px_rgba(59,130,246,0.3)] hover:scale-105 active:scale-95 transition-all flex items-center gap-4"
              >
                <Play className="size-5 fill-current" />
                Resume Routine
              </button>
            )}
            
            <button 
              onClick={onStop}
              className="px-10 py-6 bg-rose-500 text-white rounded-full font-black text-xs uppercase tracking-[0.2em] shadow-[0_20px_50px_rgba(239,68,68,0.3)] hover:scale-105 active:scale-95 transition-all flex items-center gap-4"
            >
              <Square className="size-5 fill-current" />
              Terminate
            </button>
          </>
        )}
      </div>

      <GlassCard title="Mission Pipeline Engine" className="p-12">
          <div className="relative flex justify-between items-center px-10">
              <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/5 -translate-y-1/2 overflow-hidden">
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer opacity-30" />
              </div>
              <div 
                className="absolute top-1/2 left-0 h-[2px] bg-primary transition-all duration-1000 -translate-y-1/2 shadow-[0_0_15px_rgba(34,197,94,0.5)] overflow-hidden" 
                style={{ width: `${(MISSION_PHASES.indexOf(missionStatus.phase) / (MISSION_PHASES.length - 1)) * 100}%` }}
              >
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
              </div>
              
              {MISSION_PHASES.map((phase) => {
                  const index = MISSION_PHASES.indexOf(phase);
                  const currentIndex = MISSION_PHASES.indexOf(missionStatus.phase);
                  const isComplete = index < currentIndex;
                  const isActive = index === currentIndex;
                  
                  return (
                      <div key={phase} className="relative z-10 flex flex-col items-center gap-6">
                          <motion.div 
                            animate={isActive && !isPaused ? { scale: [1, 1.15, 1], boxShadow: "0 0 30px rgba(34,197,94,0.4)" } : isActive && isPaused ? { scale: 1, boxShadow: "0 0 15px rgba(250,204,21,0.3)" } : {}}
                            transition={{ repeat: Infinity, duration: 2.5 }}
                            className={cn(
                                "size-20 lg:size-24 rounded-full flex items-center justify-center border-2 transition-all duration-700",
                                isComplete ? "bg-primary/10 border-primary text-primary" :
                                isActive && !isPaused ? "bg-primary/20 border-primary text-white" :
                                isActive && isPaused ? "bg-warning/20 border-warning text-warning" :
                                "bg-slate-900 border-white/5 text-slate-700"
                            )}
                          >
                            <span className="text-sm font-black">
                                {isComplete ? <ShieldCheck className="size-8" /> : phase[0]}
                            </span>
                          </motion.div>
                          <div className="flex flex-col items-center gap-2">
                              <span className={cn(
                                "text-[10px] font-black uppercase tracking-[0.2em]",
                                isActive ? "text-white" : isComplete ? "text-primary/60" : "text-slate-700"
                              )}>{phase}</span>
                              {isActive && (
                                <div className="flex flex-col items-center px-4 py-1 bg-white/5 rounded-full border border-white/10">
                                  <span className="text-[10px] font-black text-white/60 uppercase tracking-widest">{missionStatus.progress.toFixed(0)}%</span>
                                  {isPaused && <span className="text-[8px] font-black text-warning uppercase tracking-tighter">SUSPENDED</span>}
                                </div>
                              )}
                          </div>
                      </div>
                  )
              })}
          </div>
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <GlassCard title="Telemetry Uplink" icon={<Zap className="size-4" />}>
              <div className="space-y-6">
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Signal Consistency</span>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-black text-primary">STABLE</span>
                        <div className="flex gap-1">
                            {[1,2,3,4,5].map(i => <div key={i} className="w-1 h-3 bg-primary rounded-full" />)}
                        </div>
                      </div>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Transmission Latency</span>
                      <span className="text-xs font-black text-white">12.4ms</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Quantum Handshake</span>
                      <span className="text-xs font-black text-secondary uppercase">Verified</span>
                  </div>
              </div>
          </GlassCard>

          <GlassCard title="Decision Engine Override" icon={<Crosshair className="size-4" />}>
              <div className="space-y-4">
                  {[
                      { label: 'Dynamic Terrain Mapping', active: true },
                      { label: 'Autonomous Collision Guard', active: true },
                      { label: 'Spectral Cluster Analysis', active: false },
                  ].map((item) => (
                      <div key={item.label} className={cn(
                          "p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between",
                          item.active ? "bg-white/[0.03] border-white/10" : "bg-transparent border-white/5 opacity-40 grayscale"
                      )}>
                          <span className="text-xs font-bold text-slate-300">{item.label}</span>
                          <div className={cn(
                              "w-10 h-5 rounded-full p-1 transition-all duration-500 flex items-center",
                              item.active ? "bg-primary/20" : "bg-white/10"
                          )}>
                              <div className={cn(
                                  "size-3 rounded-full transition-all duration-500",
                                  item.active ? "bg-primary translate-x-5" : "bg-slate-700 translate-x-0"
                              )} />
                          </div>
                      </div>
                  ))}
              </div>
          </GlassCard>
      </div>
    </div>
  );
}

