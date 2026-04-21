
import { GlassCard } from '../components/GlassCard';
import { AssistantPanel } from '../components/AssistantPanel';
import { MissionStatus } from '../data/simulator';
import { WeatherData } from '../hooks/useMission';
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip, LineChart, Line, CartesianGrid } from 'recharts';
import { Thermometer, Droplets, Heart, Target, MapPin, TrendingUp, TrendingDown, Clock } from 'lucide-react';
import { Location } from '../data/locations';
import { motion } from 'motion/react';
import { AnimatedNumber } from '../components/AnimatedNumber';

interface DashboardProps {
  missionStatus: MissionStatus;
  weather: WeatherData;
  location: Location;
}

const mockChartData = Array.from({ length: 12 }, (_, i) => ({
  time: `${i}:00`,
  health: 80 + Math.random() * 15,
  moisture: 50 + Math.random() * 20
}));

const miniChartData = Array.from({ length: 10 }, () => ({ val: Math.random() }));

export function Dashboard({ missionStatus, weather, location }: DashboardProps) {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
             <div className="size-2 rounded-full bg-primary animate-pulse shadow-[0_0_12px_rgba(34,197,94,0.6)]" />
             <span className="text-primary font-black text-[10px] uppercase tracking-[0.4em]">Neural Uplink: Active</span>
          </div>
          <h1 className="text-6xl lg:text-7xl font-black tracking-tighter text-white leading-none">
            {location.name} <span className="text-white/20 whitespace-nowrap">Control</span>
          </h1>
        </div>
        
        <div className="flex gap-4 w-full md:w-auto">
           <GlassCard className="p-6 px-10 flex items-center gap-6 flex-1 md:flex-none">
              <div className="size-12 bg-secondary/10 rounded-2xl flex items-center justify-center border border-secondary/20">
                <Thermometer className="text-secondary size-6" />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Atmosphere</p>
                <div className="flex items-center gap-2">
                    <p className="text-2xl font-black"><AnimatedNumber value={weather.temp} /></p>
                    <span className="text-slate-500 text-sm font-bold">°C</span>
                    {weather.trend === 'up' ? <TrendingUp className="size-4 text-primary" /> : <TrendingDown className="size-4 text-rose-500" />}
                </div>
              </div>
           </GlassCard>
           <GlassCard className="p-6 px-10 flex items-center gap-6 flex-1 md:flex-none">
              <div className="size-12 bg-primary/10 rounded-2xl flex items-center justify-center border border-primary/20">
                <Droplets className="text-primary size-6" />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Humidity</p>
                <div className="flex items-center gap-2">
                    <p className="text-2xl font-black"><AnimatedNumber value={weather.humidity} /></p>
                    <span className="text-slate-500 text-sm font-bold">%</span>
                </div>
              </div>
           </GlassCard>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
        {/* Main Stats */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <GlassCard title="Plant Vitality" icon={<Heart className="size-4" />}>
                <div className="flex justify-between items-end mb-6">
                    <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-black text-primary"><AnimatedNumber value={missionStatus.cropHealth} /></span>
                        <span className="text-xs font-bold text-slate-500">NDVI</span>
                    </div>
                    <div className="w-16 h-8 opacity-40">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={miniChartData}>
                                <Line type="monotone" dataKey="val" stroke="#22c55e" strokeWidth={2} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden relative">
                   <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: `${missionStatus.cropHealth}%` }}
                     className="h-full bg-primary/60 shadow-[0_0_12px_rgba(34,197,94,0.4)] relative" 
                   >
                      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                   </motion.div>
                </div>
             </GlassCard>

             <GlassCard title="Hydration Index" icon={<Droplets className="size-4" />}>
                <div className="flex justify-between items-end mb-6">
                    <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-black text-secondary"><AnimatedNumber value={missionStatus.soilMoisture} /></span>
                        <span className="text-xs font-bold text-slate-500">VWC</span>
                    </div>
                    <div className="w-16 h-8 opacity-40">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={miniChartData}>
                                <Line type="monotone" dataKey="val" stroke="#3b82f6" strokeWidth={2} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden relative">
                   <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: `${missionStatus.soilMoisture}%` }}
                     className="h-full bg-secondary/60 shadow-[0_0_12px_rgba(59,130,246,0.4)] relative" 
                   >
                      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                   </motion.div>
                </div>
             </GlassCard>

             <GlassCard title="Mission Progress" icon={<Target className="size-4" />}>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-3xl font-black text-white">{missionStatus.phase}</span>
                </div>
                <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-black tracking-widest text-slate-500">
                        <span>PHASE STATUS</span>
                        <span className="text-white">{missionStatus.progress.toFixed(0)}%</span>
                    </div>
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden relative">
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${missionStatus.progress}%` }}
                            className="h-full bg-white/40 relative" 
                        >
                           <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                        </motion.div>
                    </div>
                </div>
             </GlassCard>
          </div>

          <GlassCard title="Real-time Health Analytics" className="h-[450px] relative overflow-hidden">
             <div className="absolute inset-0 liquid-glow-primary animate-pulse-glow" />
             <div className="h-full -ml-8 pt-4 relative z-10">
               <ResponsiveContainer width="100%" height="90%">
                 <AreaChart data={mockChartData}>
                   <defs>
                     <linearGradient id="colorHealth" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#22c55e" stopOpacity={0.6}/>
                       <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                     </linearGradient>
                   </defs>
                   <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.15)" vertical={false} />
                   <XAxis 
                     dataKey="time" 
                     stroke="rgba(255,255,255,0.6)" 
                     fontSize={10} 
                     tickLine={false} 
                     axisLine={false} 
                     tick={{dy: 10, fontWeight: 'black'}} 
                   />
                   <Tooltip 
                     contentStyle={{ backgroundColor: 'rgba(2, 4, 10, 0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '24px', backdropFilter: 'blur(12px)' }}
                     itemStyle={{ color: '#22c55e' }}
                   />
                   <Area 
                     type="monotone" 
                     dataKey="health" 
                     stroke="#22c55e" 
                     strokeWidth={4} 
                     fillOpacity={1} 
                     fill="url(#colorHealth)" 
                     dot={{ r: 4, fill: '#22c55e', strokeWidth: 2, stroke: '#02040a' }}
                   />
                 </AreaChart>
               </ResponsiveContainer>
             </div>
          </GlassCard>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <GlassCard title="Drone Eye: Active Feed" className="h-[250px] p-0 overflow-hidden relative group">
                <img 
                    src="https://picsum.photos/seed/farm_aerial/800/400" 
                    alt="Live Feed" 
                    className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" 
                    referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#02040a] via-transparent to-transparent opacity-80" />
                <div className="absolute top-6 right-6 flex items-center gap-2 px-3 py-1 bg-rose-500 rounded-full animate-pulse">
                    <div className="size-1.5 rounded-full bg-white" />
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">LIVE</span>
                </div>
                <div className="absolute bottom-6 left-8 space-y-1">
                    <div className="flex items-center gap-2">
                        <MapPin className="size-4 text-primary" />
                        <span className="text-xs font-black text-white uppercase tracking-widest">Sector {String.fromCharCode(65 + Math.floor(Math.random() * 26))}4-9</span>
                    </div>
                    <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">GPS: 12.2958° N, 76.6394° E</p>
                </div>
            </GlassCard>
            <GlassCard title="Atmospheric Diagnostics" className="h-[250px]">
                <div className="space-y-6 mt-4">
                    <div className="flex flex-col gap-2">
                        <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-500">
                            <span>Wind Stability</span>
                            <span className="text-white">OPTIMAL</span>
                        </div>
                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-primary w-[88%]" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                            <Clock className="size-4 text-slate-500 mb-2" />
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Est. Completion</p>
                            <p className="text-xl font-black text-white">12:44</p>
                        </div>
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                            <Target className="size-4 text-slate-500 mb-2" />
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Target Accuracy</p>
                            <p className="text-xl font-black text-white">99.2%</p>
                        </div>
                    </div>
                </div>
            </GlassCard>
          </div>
        </div>

        {/* AI Assistant Column */}
        <div className="col-span-12 lg:col-span-4 h-full min-h-[800px]">
            <AssistantPanel missionStatus={missionStatus} />
        </div>
      </div>
    </div>
  );
}
