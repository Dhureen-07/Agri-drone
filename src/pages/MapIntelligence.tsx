
import { GlassCard } from '../components/GlassCard';
import { Map as MapIcon, Navigation, Layers, ZoomIn, ZoomOut } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { cn } from '../lib/utils';

const zones = [
    { id: 'A1', x: '20%', y: '30%', status: 'optimal', health: 92 },
    { id: 'A2', x: '45%', y: '25%', status: 'warning', health: 74 },
    { id: 'B1', x: '35%', y: '60%', status: 'optimal', health: 88 },
    { id: 'B2', x: '65%', y: '50%', status: 'danger', health: 62 },
];

export function MapIntelligence() {
  const [selectedZone, setSelectedZone] = useState<typeof zones[0] | null>(null);

  return (
    <div className="h-full flex flex-col gap-8 animate-in fade-in duration-700">
      <header className="flex justify-between items-end">
        <div>
          <span className="text-secondary font-bold text-xs uppercase tracking-[0.2em] mb-2 block">Map Intelligence</span>
          <h1 className="text-5xl font-black tracking-tighter text-white">Spatial Analysis</h1>
        </div>
        <div className="flex gap-4">
             <button className="p-4 glass-panel rounded-2xl text-slate-400 hover:text-white transition-all"><Layers className="size-5" /></button>
             <button className="p-4 glass-panel rounded-2xl text-slate-400 hover:text-white transition-all"><Navigation className="size-5" /></button>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-12 gap-8 min-h-0">
        <div className="col-span-12 lg:col-span-8 relative rounded-[3rem] overflow-hidden group shadow-2xl glass-panel">
            <img 
                src="https://picsum.photos/seed/karnataka_fields/1200/800" 
                alt="Map Background" 
                className="w-full h-full object-cover opacity-60"
                referrerPolicy="no-referrer"
            />
            {/* Heatmap/Overlay effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-secondary/10 pointer-events-none" />
            
            {/* Simulation zones */}
            {zones.map((zone) => (
                <motion.button
                    key={zone.id}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    whileHover={{ scale: 1.2 }}
                    onClick={() => setSelectedZone(zone)}
                    className={cn(
                        "absolute w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all shadow-xl",
                        zone.status === 'optimal' ? "bg-primary/20 border-primary text-primary" :
                        zone.status === 'warning' ? "bg-amber-500/20 border-amber-500 text-amber-500" :
                        "bg-rose-500/20 border-rose-500 text-rose-500"
                    )}
                    style={{ left: zone.x, top: zone.y }}
                >
                    <span className="text-[10px] font-black">{zone.id}</span>
                </motion.button>
            ))}

            {/* Controls */}
            <div className="absolute bottom-8 left-8 flex flex-col gap-2">
                <button className="p-3 glass-panel rounded-xl text-white hover:bg-white/10 transition-all"><ZoomIn className="size-4" /></button>
                <button className="p-3 glass-panel rounded-xl text-white hover:bg-white/10 transition-all"><ZoomOut className="size-4" /></button>
            </div>

            <div className="absolute bottom-8 right-8 px-6 py-3 glass-panel rounded-full flex items-center gap-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Heatmap Intensity</span>
                <div className="flex gap-1">
                    <div className="w-4 h-4 rounded-sm bg-primary/20" />
                    <div className="w-4 h-4 rounded-sm bg-primary/50" />
                    <div className="w-4 h-4 rounded-sm bg-primary shadow-[0_0_10px_#6bff8f]" />
                </div>
            </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-8">
            <GlassCard title="Zone Data Inspection" className="h-full flex flex-col justify-between">
                {selectedZone ? (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-8"
                    >
                        <div className="flex justify-between items-center">
                            <h4 className="text-3xl font-black text-white">Zone {selectedZone.id}</h4>
                            <div className={cn(
                                "px-3 py-1 rounded-full text-[10px] font-bold uppercase",
                                selectedZone.status === 'optimal' ? "bg-primary/10 text-primary" : "bg-rose-500/10 text-rose-500"
                            )}>{selectedZone.status}</div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Health Index</p>
                                <p className="text-2xl font-black text-primary">{selectedZone.health}%</p>
                            </div>
                            <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Chlorophyll</p>
                                <p className="text-2xl font-black text-secondary">92.4%</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                             <p className="text-sm text-slate-400 leading-relaxed">Multispectral analysis indicates uniform maturation in this sector. Recommend continuous monitoring of local humidity levels during peak transpiration hours.</p>
                             <button className="w-full py-4 bg-primary/20 hover:bg-primary/30 text-primary rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all">
                                Dispatch Field Drone
                             </button>
                        </div>
                    </motion.div>
                ) : (
                    <div className="flex flex-col items-center justify-center text-center py-12">
                        <MapIcon className="size-16 text-slate-700 mb-6" />
                        <p className="text-slate-500 font-medium italic">Select a sector bubble to inspect spatial data and AI insights.</p>
                    </div>
                )}

                <div className="mt-auto pt-8 border-t border-white/5">
                     <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Regional Metadata</p>
                     <div className="space-y-2 text-xs font-medium">
                         <div className="flex justify-between"><span className="text-slate-500">Surface Temp</span><span>24.2°C</span></div>
                         <div className="flex justify-between"><span className="text-slate-500">Soil Comp</span><span>Silty Clay</span></div>
                         <div className="flex justify-between"><span className="text-slate-500">Elevation</span><span>920m</span></div>
                     </div>
                </div>
            </GlassCard>
        </div>
      </div>
    </div>
  );
}
