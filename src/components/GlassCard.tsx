
import { ReactNode } from 'react';
import { cn } from '../lib/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  icon?: ReactNode;
}

export function GlassCard({ children, className, title, icon }: GlassCardProps) {
  return (
    <div className={cn(
      "glass-card rounded-[2rem] p-8 relative overflow-hidden group transition-all duration-500",
      "hover:border-white/[0.15] hover:shadow-[0_12px_48px_0_rgba(0,0,0,0.5)]",
      "inner-shadow-glass",
      className
    )}>
      {(title || icon) && (
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            {icon && <div className="text-primary/60 group-hover:text-primary transition-colors duration-300">{icon}</div>}
            {title && <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 group-hover:text-slate-400 transition-colors duration-300">{title}</h3>}
          </div>
          <div className="size-1.5 rounded-full bg-white/10 group-hover:bg-primary/40 transition-all duration-300" />
        </div>
      )}
      <div className="relative z-10 transition-transform duration-500 group-hover:translate-y-[-2px]">
        {children}
      </div>
    </div>
  );
}
