
import { LayoutDashboard, Rocket, Map, BarChart3, Bell, MessageSquare, Settings } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '../lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Rocket, label: 'Mission Control', path: '/mission' },
  { icon: Map, label: 'Map Intelligence', path: '/map' },
  { icon: BarChart3, label: 'Analytics', path: '/analytics' },
  { icon: Bell, label: 'Alert Center', path: '/alerts' },
  { icon: MessageSquare, label: 'AI Assistant', path: '/assistant' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-slate-950/60 backdrop-blur-3xl border-r border-white/10 z-40 pt-20 px-4 hidden lg:flex flex-col gap-8">
      <div className="mt-8 flex items-center gap-3 px-4">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30">
            <Rocket className="text-primary size-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white">Cmd Center</h2>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">V3.4 ACTIVE</p>
          </div>
      </div>

      <nav className="flex flex-col gap-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 group",
              isActive 
                ? "bg-white/10 text-primary shadow-[0_0_15px_rgba(107,255,143,0.15)]" 
                : "text-slate-500 hover:text-white hover:bg-white/5 hover:translate-x-1"
            )}
          >
            <item.icon className="size-5" />
            <span className="text-xs font-bold uppercase tracking-widest">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto mb-8 p-4 glass-card rounded-2xl">
        <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] text-primary font-bold uppercase tracking-widest">System Health</span>
            <span className="text-[10px] text-white font-black">98%</span>
        </div>
        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-primary w-[98%] shadow-[0_0_8px_rgba(107,255,143,0.5)]"></div>
        </div>
      </div>
    </aside>
  );
}
