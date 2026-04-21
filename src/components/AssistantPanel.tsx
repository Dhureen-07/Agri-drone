
import { BrainCircuit, Sparkles, AlertCircle, ArrowRight, Cpu, Zap, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MissionStatus } from '../data/simulator';
import { cn } from '../lib/utils';
import { GlassCard } from './GlassCard';

interface AssistantPanelProps {
  missionStatus: MissionStatus;
}

export function AssistantPanel({ missionStatus }: AssistantPanelProps) {
  const getInsights = () => {
    const insights = [];
    
    if (missionStatus.soilMoisture < 55) {
      insights.push({
        id: 'moisture-low',
        title: 'Thermal Variance: Zone B',
        message: `Soil moisture dropped to ${missionStatus.soilMoisture.toFixed(1)}%. Possible irrigation blockage detected by thermal scan.`,
        confidence: 94,
        type: 'warning',
        impact: 'High'
      });
    }
    
    if (missionStatus.cropHealth < 80) {
      insights.push({
        id: 'health-low',
        title: 'Parasitic Signature',
        message: 'Multispectral analysis indicates 12% NDVI drop in SE quadrant. Suggest precision sampling.',
        confidence: 88,
        type: 'danger',
        impact: 'Critical'
      });
    }
    
    if (missionStatus.phase === 'Detection' || missionStatus.phase === 'Spraying') {
        insights.push({
           id: 'intervention',
           title: 'Dynamic Retargeting',
           message: 'Targeting anomalous growth clusters in Sector A. Swarm optimization active.',
           confidence: 97,
           type: 'info',
           impact: 'Efficiency'
        });
    }
    
    // Default fallback insight if nothing else
    if (insights.length === 0) {
        insights.push({
            id: 'nominal',
            title: 'Growth trajectory optimal',
            message: 'Photosynthetic efficiency is within 1.2% of seasonal baseline. No intervention required.',
            confidence: 99,
            type: 'info',
            impact: 'Normal'
        });
    }

    return insights;
  };

  const insights = getInsights();

  return (
    <div className="flex flex-col h-full space-y-8 animate-in fade-in slide-in-from-right-8 duration-1000">
      <div className="flex items-center justify-between">
         <div className="flex items-center gap-3">
             <div className="size-10 bg-primary/20 rounded-2xl flex items-center justify-center border border-primary/20 relative">
               <BrainCircuit className="text-primary size-6" />
               <div className="absolute -top-1 -right-1 size-3 bg-secondary rounded-full border-2 border-[#02040a] animate-pulse" />
             </div>
             <div>
                <h2 className="text-xl font-black text-white leading-none">AgriGen Intelligence</h2>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Neural Lattice V2.4</span>
             </div>
         </div>
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto custom-scrollbar pr-2 h-[calc(100vh-280px)]">
        <AnimatePresence mode="popLayout">
          {insights.map((insight) => (
            <motion.div
              key={insight.id}
              layout
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, x: 20 }}
              transition={{ duration: 0.5 }}
            >
              <GlassCard className="p-6 relative group border-white/5 bg-white/[0.02]">
                <div className="flex justify-between items-start mb-4">
                  <div className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5",
                    insight.type === 'danger' ? "bg-rose-500/20 text-rose-500 border border-rose-500/20" :
                    insight.type === 'warning' ? "bg-warning/20 text-warning border border-warning/20" :
                    "bg-primary/20 text-primary border border-primary/20"
                  )}>
                    <div className="size-1.5 rounded-full bg-current" />
                    {insight.impact}
                  </div>
                  <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Conf: {insight.confidence}%</span>
                </div>
                <h4 className="text-base font-black text-white mb-2 leading-tight">{insight.title}</h4>
                <p className="text-sm text-slate-400 font-medium leading-relaxed mb-6">{insight.message}</p>
                
                <div className="flex gap-3">
                   <button className="flex-1 py-3 px-4 bg-primary text-background rounded-2xl font-black text-[10px] uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all">
                      Apply Vector
                   </button>
                   <button className="p-3 bg-white/5 text-slate-500 rounded-2xl border border-white/5 hover:bg-white/10 hover:text-white transition-all">
                      <ArrowRight className="size-4" />
                   </button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>

        <GlassCard className="p-8 border-dashed border-white/10 bg-transparent flex flex-col items-center text-center gap-6">
            <div className="size-16 bg-white/5 rounded-3xl flex items-center justify-center border border-white/5 text-slate-500">
               <Cpu className="size-8" />
            </div>
            <div>
                <h5 className="text-sm font-black text-white uppercase tracking-widest mb-2">Autonomous Routine</h5>
                <p className="text-xs text-slate-600 font-medium tracking-wide leading-relaxed">
                    Agent successfully processed 12.4GB of spectral telemetry since launch. No catastrophic anomalies detected.
                </p>
            </div>
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-primary/40 w-[64%] animate-shimmer" />
            </div>
        </GlassCard>
      </div>

      <div className="glass-panel p-4 rounded-3xl mt-auto border border-white/5 shadow-2xl">
          <div className="flex items-center gap-3">
              <div className="size-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_#6bff8f]" />
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Quantum Handshake: Valid</span>
          </div>
      </div>
    </div>
  );
}

