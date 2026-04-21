
import { Battery, Wifi, ChevronDown } from 'lucide-react';
import { KARNATAKA_LOCATIONS, Location } from '../data/locations';
import { cn } from '../lib/utils';

interface NavbarProps {
    currentLocation: Location;
    onLocationChange: (loc: Location) => void;
}

export function Navbar({ currentLocation, onLocationChange }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 h-20 bg-slate-950/40 backdrop-blur-3xl border-b border-white/10 px-8 flex justify-between items-center">
      <div className="flex items-center gap-8">
        <span className="text-2xl font-black text-primary tracking-tighter">AgriDrone</span>
        
        <div className="relative group">
            <button className="flex items-center gap-3 px-4 py-2 glass-card rounded-full text-xs font-bold text-slate-300 hover:text-primary transition-colors">
                {currentLocation.name}
                <ChevronDown className="size-4" />
            </button>
            <div className="absolute top-full left-0 mt-2 w-48 glass-panel rounded-2xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 shadow-2xl">
                {KARNATAKA_LOCATIONS.map(loc => (
                    <button
                        key={loc.id}
                        onClick={() => onLocationChange(loc)}
                        className={cn(
                            "w-full text-left px-4 py-2 rounded-xl text-xs font-medium transition-colors",
                            currentLocation.id === loc.id ? "bg-primary/20 text-primary" : "text-slate-400 hover:bg-white/5 hover:text-white"
                        )}
                    >
                        {loc.name}
                    </button>
                ))}
            </div>
        </div>
      </div>

      <div className="flex items-center gap-8">
          <div className="flex items-center gap-4 text-primary opacity-80">
            <div className="flex items-center gap-2">
                 <Wifi className="size-4" />
                 <span className="text-[10px] font-bold uppercase tracking-widest hidden sm:block">Link Secure</span>
            </div>
            <div className="flex items-center gap-2">
                 <Battery className="size-4" />
                 <span className="text-[10px] font-bold uppercase tracking-widest hidden sm:block">84%</span>
            </div>
          </div>

          <div className="h-10 w-10 rounded-full border border-white/10 overflow-hidden ring-2 ring-primary/20">
              <img 
                src="https://picsum.photos/seed/pilot/200/200" 
                alt="Pilot Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
          </div>
      </div>
    </nav>
  );
}
