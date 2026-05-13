import { useState } from "react";
import { motion } from "motion/react";
import { 
  Plus, 
  Calendar, 
  Tag, 
  Sparkles,
  Book,
  Search,
  ChevronRight,
  TrendingUp,
  Brain,
  Hash,
  PenTool,
  Save,
  Clock
} from "lucide-react";
import { cn } from "@/src/lib/utils";

export function JournalPage() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="grid lg:grid-cols-12 gap-10 selection:bg-primary/10 pb-16">
      {/* Left List Column */}
      <div className="lg:col-span-4 space-y-10">
        <div className="glass-card p-10 bg-white/40 border-white/20 shadow-2xl shadow-black/5">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xl font-black text-[#2C3639] tracking-tight italic">Reflections</h3>
            <button className="w-12 h-12 rounded-2xl bg-[#2C3639] flex items-center justify-center hover:scale-110 transition-transform shadow-xl shadow-black/20 group">
              <Plus className="w-6 h-6 text-white group-hover:rotate-90 transition-transform duration-500" />
            </button>
          </div>
          
          <div className="relative mb-10">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5C675D]/40" />
            <input 
              type="text" 
              placeholder="Search your soul..." 
              className="w-full bg-white border border-[#5C675D]/10 rounded-2xl py-4 pl-14 pr-6 text-sm outline-none focus:border-primary/40 transition-all font-medium placeholder:text-[#5C675D]/40 text-[#2C3639] shadow-inner"
            />
          </div>

          <div className="space-y-4">
            {[
              { title: "Managing the Craving", date: "Today", mood: "Challenged", color: "bg-accent-amber" },
              { title: "Morning Gratitude", date: "Yesterday", mood: "Peaceful", color: "bg-primary" },
              { title: "Reflections on Resilience", date: "May 10", mood: "Strong", color: "bg-primary" },
              { title: "The 3 AM Anchor", date: "May 08", mood: "Vulnerable", color: "bg-accent-red" },
            ].map((entry) => (
              <div key={entry.title} className="p-6 rounded-[2rem] bg-white/60 border border-white/40 hover:bg-white hover:shadow-2xl transition-all cursor-pointer group hover:-translate-y-1 duration-500">
                 <div className="flex justify-between items-start mb-4">
                    <p className="text-base font-black text-[#2C3639] tracking-tight group-hover:text-primary transition-colors italic">{entry.title}</p>
                    <span className="text-[10px] text-[#5C675D]/40 uppercase font-black tracking-widest">{entry.date}</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <div className={cn("w-2 h-2 rounded-full", entry.color)} />
                    <span className="text-[10px] uppercase font-black text-[#5C675D]/60 tracking-[0.2em]">{entry.mood}</span>
                 </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-10 bg-white/40 border-white/20 shadow-xl shadow-black/5">
           <h4 className="font-black text-[12px] uppercase tracking-[0.2em] mb-8 flex items-center gap-4 text-[#2C3639]">
             <Hash className="w-5 h-5 text-primary" />
             Recurring Themes
           </h4>
           <div className="flex flex-wrap gap-3">
              {["Gratitude", "Patience", "Neural Flow", "Anchor Support", "Routine"].map(tag => (
                <span key={tag} className="px-5 py-3 rounded-xl bg-white border border-[#5C675D]/10 text-[10px] font-black uppercase tracking-widest text-[#5C675D]/60 hover:text-white hover:bg-primary transition-all cursor-pointer shadow-sm">
                  {tag}
                </span>
              ))}
           </div>
        </div>

        <div className="glass-card p-10 bg-[#2C3639] text-white border-none shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 right-0 p-8 opacity-5">
             <Clock className="w-24 h-24 text-white" />
           </div>
           <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-4">Journal Consistency</p>
           <h4 className="text-3xl font-black italic tracking-tighter mb-2">92% Engagement</h4>
           <p className="text-xs text-white/50 leading-relaxed font-medium">Your reflective depth has increased significantly this week. Keep flowing.</p>
        </div>
      </div>

      {/* Main Journal Editor */}
      <div className="lg:col-span-8 space-y-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "circOut" }}
          className="glass-card p-12 md:p-16 flex flex-col min-h-[700px] bg-white/40 border-white/20 shadow-2xl shadow-black/5"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 pb-12 border-b border-[#5C675D]/10 gap-8">
            <div>
              <p className="text-[11px] text-[#5C675D]/40 uppercase tracking-[0.4em] font-black mb-3">Reflective Entry Hub</p>
              <h2 className="text-4xl font-black text-[#2C3639] tracking-tighter italic">Managing the Craving</h2>
            </div>
            <div className="flex gap-6 items-center">
               <button className="flex items-center gap-3 text-[#5C675D]/60 hover:text-primary text-[10px] font-black uppercase tracking-[0.3em] transition-all group">
                  <Calendar className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Audit
               </button>
               <button className="bg-[#2C3639] text-white px-10 py-5 rounded-[2rem] text-[10px] font-black uppercase tracking-[0.3em] shadow-2xl shadow-black/20 hover:-translate-y-1 transition-all flex items-center gap-3 active:translate-y-0">
                  <Save className="w-4 h-4 text-primary" />
                  Preserve
               </button>
            </div>
          </div>

          <div className="flex-1">
             <textarea 
              placeholder="Start your flow... Nasha Shield is holding space for your truth."
              className="w-full h-full bg-transparent border-none outline-none text-2xl text-[#2C3639] placeholder:text-[#5C675D]/20 resize-none leading-[1.6] font-serif italic tracking-tight font-medium"
             />
          </div>

          <div className="mt-12 pt-12 border-t border-[#5C675D]/10 flex flex-wrap items-center justify-between gap-10">
             <div className="flex items-center gap-6">
                <button className="w-14 h-14 rounded-2xl bg-white shadow-xl border border-[#5C675D]/10 text-primary flex items-center justify-center hover:scale-110 transition-all">
                   <Tag className="w-6 h-6" />
                </button>
                <div className="h-10 w-[2px] bg-[#5C675D]/10 hidden sm:block" />
                <div className="flex items-center gap-4 px-6 py-3 rounded-2xl bg-accent-amber/5 border border-accent-amber/10 text-accent-amber text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-black/5 animate-pulse-slow">
                   <TrendingUp className="w-4 h-4" />
                   Cerebral Activity Elevated
                </div>
             </div>
             
             <div className="flex items-center gap-10">
                <span className="text-[11px] font-black uppercase tracking-[0.3em] text-[#5C675D]/40">324 Insight Fragments Captured</span>
                <button className="w-16 h-16 rounded-[2rem] bg-primary text-white hover:scale-110 transition-all shadow-xl shadow-primary/30 flex items-center justify-center group">
                  <Sparkles className="w-7 h-7 group-hover:rotate-12 transition-transform duration-500" />
                </button>
             </div>
          </div>
        </motion.div>

        {/* AI Insight Cards */}
        <div className="grid md:grid-cols-2 gap-10">
           <div className="glass-card p-12 bg-white/40 border-white/20 shadow-2xl shadow-black/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-1000">
                <Brain className="w-32 h-32" />
              </div>
              <div className="flex items-center gap-5 mb-10">
                 <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-xl shadow-primary/30">
                    <Brain className="w-7 h-7" />
                 </div>
                 <h4 className="font-black text-[#2C3639] text-xl tracking-tight italic">Neural Reflection</h4>
              </div>
              <p className="text-base text-text-secondary leading-relaxed italic mb-10 border-l-4 border-primary/20 pl-8 font-medium">
                "Alex, you've referenced 'structural pressure' multiple times. Your neural biomarkers from earlier show similar spikes. Would you like to explore this tension?"
              </p>
              <button className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.4em] text-primary group-hover:gap-5 transition-all">
                Deep Dive Sessions
                <ChevronRight className="w-4 h-4" />
              </button>
           </div>

           <div className="glass-card p-12 bg-white/40 border-white/20 shadow-2xl shadow-black/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-1000">
                <Sparkles className="w-32 h-32 text-primary" />
              </div>
              <div className="flex items-center gap-5 mb-10">
                 <div className="w-14 h-14 rounded-2xl bg-[#2C3639] text-white flex items-center justify-center shadow-xl shadow-black/30">
                    <TrendingUp className="w-7 h-7 text-primary" />
                 </div>
                 <h4 className="font-black text-[#2C3639] text-xl tracking-tight italic">Evolution Index</h4>
              </div>
              <p className="text-base text-text-secondary leading-relaxed italic mb-10 border-l-4 border-primary/20 pl-8 font-medium">
                "Compared to your patterns 30 days ago, your 'Self-Regulation Velocity' has increased by 14%. You are adapting significantly faster to external triggers."
              </p>
              <button className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.4em] text-primary group-hover:gap-5 transition-all">
                View Evolution Map
                <ChevronRight className="w-4 h-4" />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}

