
import { GlassCard } from '../components/GlassCard';
import { AlertCircle, Info, CheckCircle2, History, Trash2 } from 'lucide-react';
import { MissionStatus } from '../data/simulator';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface AlertCenterProps {
    missionStatus: MissionStatus;
}

export function AlertCenter({ missionStatus }: AlertCenterProps) {
  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="space-y-4">
          <span className="text-rose-500 font-bold text-xs uppercase tracking-[0.2em] mb-2 block">Safety Hub</span>
          <h1 className="text-6xl font-black tracking-tighter text-white">Alert Center</h1>
          <p className="text-slate-400 text-lg leading-relaxed max-w-2xl">Real-time threat detection and autonomous navigation diagnostics. Priority protocols active.</p>
        </div>
        <div className="flex gap-4">
            <button className="px-6 py-3 bg-white/5 hover:bg-white/10 rounded-full text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2"><History className="size-4" /> History</button>
            <button className="px-6 py-3 bg-rose-500/10 hover:bg-rose-500/20 rounded-full text-xs font-bold uppercase tracking-widest text-rose-500 flex items-center gap-2"><Trash2 className="size-4" /> Clear All</button>
        </div>
      </header>

      <div className="space-y-6">
          <AnimatePresence mode="popLayout">
              {missionStatus.alerts.length === 0 ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-32 text-center"
                  >
                      <CheckCircle2 className="size-16 text-primary/20 mb-6" />
                      <h3 className="text-2xl font-black text-slate-600">All Systems Nominal</h3>
                      <p className="text-slate-700 mt-2">No active threats or anomalous data patterns detected.</p>
                  </motion.div>
              ) : (
                  missionStatus.alerts.map((alert) => (
                      <motion.div
                          key={alert.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          className={cn(
                              "glass-panel p-6 rounded-[2rem] flex items-center justify-between group hover:translate-x-2 transition-all duration-300",
                              alert.type === 'danger' ? "border-l-4 border-l-rose-500" : 
                              alert.type === 'warning' ? "border-l-4 border-l-amber-500" : "border-l-4 border-l-secondary"
                          )}
                      >
                          <div className="flex items-center gap-8">
                              <div className={cn(
                                  "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0",
                                  alert.type === 'danger' ? "bg-rose-500/10 text-rose-500" : "bg-slate-800 text-slate-400"
                              )}>
                                  {alert.type === 'danger' ? <AlertCircle className="size-6" /> : <Info className="size-6" />}
                              </div>
                              <div>
                                  <h4 className="text-lg font-bold text-white mb-1">{alert.message}</h4>
                                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{alert.timestamp} • SYSTEM_DAEMON_V3</p>
                              </div>
                          </div>
                          
                          <div className="flex items-center gap-4">
                               <button className="px-6 py-2 bg-white/5 hover:bg-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-400 transition-colors">Acknowledge</button>
                               <button className="p-2 text-slate-600 hover:text-white transition-colors opacity-0 group-hover:opacity-100"><Trash2 className="size-4" /></button>
                          </div>
                      </motion.div>
                  ))
              )}
          </AnimatePresence>
      </div>

      <div className="p-8 glass-card border-none bg-primary/5 rounded-[3rem] flex flex-col md:flex-row items-center gap-8">
          <div className="p-6 bg-primary/10 rounded-[2rem] text-primary">
              <ShieldCheck className="size-12" />
          </div>
          <div>
              <h3 className="text-2xl font-black text-white mb-2">Secure Link Active</h3>
              <p className="text-slate-400 max-w-xl">Fail-safe communication protocols are engaged. The drone swarm will automatically proceed to high-altitude holding patterns if signal latency exceeds 400ms.</p>
          </div>
          <button className="ml-auto px-8 py-3 glass-panel rounded-full text-xs font-black uppercase tracking-widest text-primary hover:bg-white/10 transition-all">Protocol Settings</button>
      </div>
    </div>
  );
}

function ShieldCheck({ className }: { className?: string }) {
    return <CheckCircle2 className={className} />;
}
