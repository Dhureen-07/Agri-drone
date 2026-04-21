
import { GlassCard } from '../components/GlassCard';
import { Send, User, Bot, Sparkles, BrainCircuit } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { cn } from '../lib/utils';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    metrics?: {
        cause: string;
        recommendation: string;
        confidence: number;
    }
}

export function Assistant() {
  const [messages, setMessages] = useState<Message[]>([
      { id: '1', role: 'assistant', content: 'Agent online. Monitoring mission telemetry. How can I assist with flight parameters or crop analytics today?' }
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
      if (!input.trim()) return;
      
      const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input };
      setMessages(prev => [...prev, userMsg]);
      setInput('');

      // Simulate AI thinking and response
      setTimeout(() => {
          const aiResponse: Message = {
              id: (Date.now() + 1).toString(),
              role: 'assistant',
              content: `Analyzing current metrics for Sector 4-G. Identifying correlation between soil temperature and moisture loss...`,
              metrics: {
                  cause: 'Localized heat spike detected via thermal scan.',
                  recommendation: 'Targeted irrigation in the southern quadrant (Zone B-12).',
                  confidence: 96
              }
          };
          setMessages(prev => [...prev, aiResponse]);
      }, 1000);
  };

  return (
    <div className="h-full max-w-4xl mx-auto flex flex-col gap-8 animate-in fade-in duration-700">
      <header className="flex justify-between items-center">
        <div>
          <span className="text-secondary font-bold text-xs uppercase tracking-[0.2em] mb-2 block">Interaction Node</span>
          <h1 className="text-5xl font-black tracking-tighter text-white">Advanced AI Assistant</h1>
        </div>
      </header>

      <GlassCard className="flex-1 flex flex-col min-h-0 p-0 overflow-hidden">
          <div className="flex-1 overflow-y-auto p-8 space-y-12 custom-scrollbar" ref={scrollRef}>
              <AnimatePresence mode="popLayout">
                  {messages.map((msg) => (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={cn(
                            "flex gap-6 max-w-[85%] animate-in fade-in slide-in-from-bottom-2",
                            msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
                        )}
                      >
                          <div className={cn(
                              "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg",
                              msg.role === 'assistant' ? "bg-secondary text-white" : "bg-white/10 text-slate-400"
                          )}>
                              {msg.role === 'assistant' ? <Bot className="size-6" /> : <User className="size-6" />}
                          </div>
                          
                          <div className="space-y-4">
                              <div className={cn(
                                  "p-6 rounded-[2rem] leading-relaxed text-sm font-medium",
                                  msg.role === 'assistant' ? "glass-panel border-secondary/20 shadow-xl" : "bg-white/5 border border-white/5 text-slate-300"
                              )}>
                                  {msg.content}
                                  
                                  {msg.metrics && (
                                     <div className="mt-6 pt-6 border-t border-white/10 space-y-4">
                                         <div className="grid grid-cols-2 gap-4">
                                             <div className="space-y-1">
                                                 <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Probable Cause</span>
                                                 <p className="text-xs text-white pb-1 border-b border-white/5">{msg.metrics.cause}</p>
                                             </div>
                                             <div className="space-y-1">
                                                 <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Recommendation</span>
                                                 <p className="text-xs text-secondary-dim pb-1 border-b border-primary/20">{msg.metrics.recommendation}</p>
                                             </div>
                                         </div>
                                         <div className="flex items-center justify-between">
                                              <div className="flex items-center gap-2">
                                                  <Sparkles className="size-3 text-secondary" />
                                                  <span className="text-[10px] font-extrabold text-secondary lowercase">Confidence: {msg.metrics.confidence}%</span>
                                              </div>
                                              <button className="text-[10px] font-black uppercase tracking-widest text-primary hover:brightness-110">Apply recommendation</button>
                                         </div>
                                     </div>
                                  )}
                              </div>
                              <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest ml-4">{msg.role} • 12:44 PM</p>
                          </div>
                      </motion.div>
                  ))}
              </AnimatePresence>
          </div>

          <div className="p-6 bg-slate-950/40 border-t border-white/5 flex gap-4 items-center">
              <div className="p-3 glass-panel rounded-2xl text-slate-500 hover:text-white cursor-pointer transition-all">
                  <BrainCircuit className="size-5" />
              </div>
              <div className="flex-1 relative">
                  <input 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    type="text" 
                    placeholder="Command mission parameters..." 
                    className="w-full bg-white/5 border-none rounded-full py-4 px-8 text-sm placeholder:text-slate-600 focus:ring-1 focus:ring-secondary transition-all"
                  />
              </div>
              <button 
                onClick={handleSend}
                className="w-14 h-14 bg-secondary text-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(144,147,255,0.4)] active:scale-95 transition-all"
              >
                  <Send className="size-5" />
              </button>
          </div>
      </GlassCard>

      <div className="flex justify-center gap-4">
          {['"Scan for disease signs"', '"Summarize today\'s yield"', '"Check irrigation joints"'].map((hint) => (
              <button 
                key={hint}
                onClick={() => setInput(hint.replace(/"/g, ''))}
                className="px-6 py-2 glass-panel rounded-full text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white hover:border-secondary transition-all"
              >
                  {hint}
              </button>
          ))}
      </div>
    </div>
  );
}
