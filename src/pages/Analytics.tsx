
import { GlassCard } from '../components/GlassCard';
import { AreaChart, Area, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Wallet, Activity, TrendingUp } from 'lucide-react';

const yieldData = Array.from({ length: 6 }, (_, i) => ({
    month: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'][i],
    actual: 60 + Math.random() * 30,
    forecast: 70 + Math.random() * 25
}));

export function Analytics() {
  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <header className="flex justify-between items-end">
        <div>
          <span className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-2 block">Crop Intelligence</span>
          <h1 className="text-5xl font-black tracking-tighter text-white">Advanced Analytics</h1>
        </div>
        <button className="px-8 py-3 bg-primary text-background rounded-full font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all">
          Generate Full Report
        </button>
      </header>

      <div className="grid grid-cols-12 gap-8">
          <GlassCard title="Yield Velocity & Growth Trends" className="col-span-12 lg:col-span-8 h-[450px]">
              <div className="h-full -ml-8 pt-4">
                  <ResponsiveContainer width="100%" height="90%">
                      <AreaChart data={yieldData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
                          <XAxis dataKey="month" stroke="#4a5568" fontSize={10} tickLine={false} axisLine={false} />
                          <YAxis stroke="#4a5568" fontSize={10} tickLine={false} axisLine={false} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#0c1326', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                            itemStyle={{ color: '#fff' }}
                          />
                          <Area type="monotone" dataKey="actual" stroke="#6bff8f" strokeWidth={4} fill="rgba(107,255,143,0.1)" />
                          <Area type="monotone" dataKey="forecast" stroke="#9093ff" strokeWidth={2} strokeDasharray="5 5" fill="none" />
                      </AreaChart>
                  </ResponsiveContainer>
              </div>
          </GlassCard>

          <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
              <GlassCard title="Predicted Yield" icon={<TrendingUp className="size-4" />} className="flex-1">
                  <div className="flex items-baseline gap-2 mb-6">
                      <span className="text-5xl font-black text-primary">104.2</span>
                      <span className="text-sm font-bold text-slate-500">Metric Tons</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mb-6">Simulation model V4.0 projects a 4.2% surplus compared to the historical regional average for this crop cycle.</p>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-primary w-[75%]" />
                  </div>
                  <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-600 uppercase">
                      <span>Baseline</span>
                      <span>Target Reach</span>
                  </div>
              </GlassCard>

              <GlassCard title="Economic Impact" icon={<Wallet className="size-4" />} className="flex-1">
                  <div className="flex items-baseline gap-2 mb-6">
                      <span className="text-4xl font-black text-secondary">₹12.4L</span>
                      <span className="text-sm font-bold text-slate-500">Estimated</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">Current market valuation based on localized crop quality and global demand indexing.</p>
              </GlassCard>
          </div>

          <GlassCard title="Disease Transmission Index" className="col-span-12 lg:col-span-6 h-[300px]">
              <div className="h-full -ml-8 pt-4 text-white">
                  <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={yieldData}>
                          <XAxis dataKey="month" stroke="#4a5568" fontSize={10} tickLine={false} axisLine={false} />
                          <Bar dataKey="actual" fill="#fb7185" radius={[10, 10, 0, 0]} barSize={20} />
                      </BarChart>
                  </ResponsiveContainer>
              </div>
          </GlassCard>

          <GlassCard title="System Processing Efficiency" className="col-span-12 lg:col-span-6 h-[300px] flex flex-col justify-center gap-8">
             <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-400">
                    <span>AI Inference Time</span>
                    <span className="text-primary">0.4s</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[15%]" />
                </div>
             </div>
             <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-400">
                    <span>Edge Compute Load</span>
                    <span className="text-secondary">42%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-secondary w-[42%]" />
                </div>
             </div>
             <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-400">
                    <span>Uplink Bandwidth</span>
                    <span className="text-purple-400">124 Mbps</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-400 w-[68%]" />
                </div>
             </div>
          </GlassCard>
      </div>
    </div>
  );
}
