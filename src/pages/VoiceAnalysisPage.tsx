import { useState } from "react";
import { motion } from "motion/react";
import { 
  Upload, 
  Mic, 
  FileAudio, 
  Activity, 
  CheckCircle2, 
  AlertCircle,
  Play,
  RotateCcw,
  Zap,
  Info,
  Waves,
  Scan,
  Database
} from "lucide-react";
import { cn } from "@/src/lib/utils";

export function VoiceAnalysisPage() {
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const startAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 3000);
  };

  return (
    <div className="space-y-12 pb-16 selection:bg-primary/10">
      <div className="grid lg:grid-cols-12 gap-10">
        {/* Upload & Record Card */}
        <div className="lg:col-span-7 glass-card p-12 md:p-16 flex flex-col items-center justify-center text-center bg-white/40 border-white/20 shadow-2xl shadow-black/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-12 opacity-5 translate-x-1/2 -translate-y-1/2">
            <Mic className="w-80 h-80" />
          </div>
          
          <div className="w-24 h-24 rounded-[2.5rem] bg-primary/5 flex items-center justify-center mb-10 border border-primary/10 shadow-xl shadow-black/5 relative">
             <div className="absolute inset-0 bg-primary/10 animate-pulse rounded-[2.5rem]" />
             <Mic className="w-10 h-10 text-primary relative z-10" />
          </div>
          
          <h2 className="text-3xl font-black mb-6 text-[#2C3639] tracking-tight italic">Voice Biomarker Scan</h2>
          <p className="text-text-secondary max-w-md mb-14 leading-relaxed font-medium">
            Record a 10-second vocal sample to map your current emotional stability index through clinical-grade neural biomarkers.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full max-w-lg">
            <button 
              onClick={() => setIsRecording(!isRecording)}
              className={cn(
                "flex flex-col items-center justify-center gap-6 p-10 rounded-[2.5rem] border-2 transition-all duration-700 shadow-xl",
                isRecording 
                  ? "border-accent-red bg-[#FFECE9] scale-[1.05] shadow-accent-red/20" 
                  : "border-[#5C675D]/5 bg-white hover:bg-white hover:border-primary/40 hover:-translate-y-1"
              )}
            >
              <div className={cn("p-4 rounded-2xl", isRecording ? "bg-accent-red/10 animate-pulse" : "bg-primary/5")}>
                <Mic className={cn("w-8 h-8 transition-colors duration-700", isRecording ? "text-accent-red" : "text-primary")} />
              </div>
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#2C3639]">{isRecording ? "Terminate Scan" : "Live Capture"}</span>
            </button>

            <button className="flex flex-col items-center justify-center gap-6 p-10 rounded-[2.5rem] border-2 border-dashed border-[#5C675D]/10 bg-white/40 hover:bg-white hover:border-primary/40 hover:-translate-y-1 transition-all duration-700 shadow-xl group">
              <div className="p-4 rounded-2xl bg-primary/5 group-hover:bg-primary/10 transition-colors">
                <Upload className="w-8 h-8 text-primary/60 group-hover:text-primary transition-colors" />
              </div>
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#2C3639]">Upload Audio</span>
            </button>
          </div>

          <div className="mt-14 w-full max-w-lg">
             <button 
              onClick={startAnalysis}
              disabled={isAnalyzing}
              className="w-full bg-[#2C3639] text-white py-6 rounded-[2rem] text-[11px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-4 disabled:opacity-50 shadow-2xl hover:-translate-y-1 transition-all"
             >
                {isAnalyzing ? (
                   <div className="flex items-center gap-4">
                     <div className="w-2 h-2 rounded-full bg-primary animate-bounce" />
                     <div className="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:0.2s]" />
                     <div className="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:0.4s]" />
                     Mapping Neural Pathways...
                   </div>
                ) : (
                  <>
                    <Scan className="w-5 h-5 text-primary" />
                    Deep Neural Analysis
                  </>
                )}
             </button>
          </div>
        </div>

        {/* Results Sidebar */}
        <div className="lg:col-span-5 space-y-8">
          {!showResults ? (
            <div className="glass-card p-12 h-full flex flex-col items-center justify-center text-center bg-background-alt/30 border-white/20 border-dashed border-2 opacity-60">
              <div className="p-8 rounded-full bg-white/40 mb-10 animate-pulse-slow">
                <Waves className="w-16 h-16 text-primary/20" />
              </div>
              <p className="text-sm text-text-muted font-black uppercase tracking-widest italic leading-loose">
                Waiting for vocal input <br />
                <span className="text-[10px] text-primary/40">Secure Neural Gateway Active</span>
              </p>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "circOut" }}
              className="space-y-8"
            >
              <div className="glass-card p-12 bg-white/40 border-white/20 shadow-2xl shadow-black/5">
                <div className="flex items-center justify-between mb-12">
                   <h3 className="text-xl font-black text-[#2C3639] tracking-tight italic">Biometric Audit</h3>
                   <div className="px-4 py-2 rounded-xl bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest border border-primary/20">Optimal Stability</div>
                </div>

                <div className="space-y-12">
                   <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center border border-primary/10 shadow-lg shadow-black/5 shrink-0">
                        <Activity className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between mb-3">
                           <span className="text-[11px] text-[#2C3639] uppercase tracking-[0.2em] font-black italic">Pitch Variance</span>
                           <span className="text-base font-black text-[#2C3639]">92%</span>
                        </div>
                        <div className="h-2 w-full bg-primary/5 rounded-full overflow-hidden">
                           <motion.div 
                             initial={{ width: 0 }}
                             animate={{ width: "92%" }}
                             transition={{ duration: 1.5, ease: "circOut" }}
                             className="h-full bg-primary" 
                           />
                        </div>
                      </div>
                   </div>
                   <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-accent-amber/5 flex items-center justify-center border border-accent-amber/10 shadow-lg shadow-black/5 shrink-0">
                        <Zap className="w-6 h-6 text-accent-amber" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between mb-3">
                           <span className="text-[11px] text-[#2C3639] uppercase tracking-[0.2em] font-black italic">Neural Rhythm</span>
                           <span className="text-base font-black text-[#2C3639]">88%</span>
                        </div>
                        <div className="h-2 w-full bg-primary/5 rounded-full overflow-hidden">
                           <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: "88%" }}
                              transition={{ duration: 1.5, ease: "circOut", delay: 0.2 }}
                              className="h-full bg-accent-amber" 
                           />
                        </div>
                      </div>
                   </div>
                </div>
              </div>

              <div className="glass-card p-10 bg-[#2C3639] text-white border-none shadow-2xl relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-8 opacity-5">
                   <Info className="w-32 h-32" />
                 </div>
                 <h4 className="font-black flex items-center gap-4 mb-6 text-white/50 text-[12px] uppercase tracking-[0.2em]">
                   <Info className="w-5 h-5 text-primary" />
                   AI Interpretation
                 </h4>
                 <p className="text-sm text-white/80 leading-relaxed italic pr-6 font-medium">
                   "Your vocal biomarkers indicate a strong baseline today. Minimal jitter in phoneme delivery suggest high emotional control and low autonomic arousal. This is a great window for reflective journaling or complex tasks."
                 </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                 <button className="px-6 py-5 rounded-[1.5rem] bg-white border border-[#5C675D]/10 text-[#2C3639] text-[10px] font-black uppercase tracking-[0.2em] shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 active:translate-y-0">
                    <RotateCcw className="w-4 h-4 text-primary/40" />
                    Reset
                 </button>
                 <button className="primary-button py-5 text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20 flex items-center justify-center gap-3 hover:-translate-y-1 transition-all">
                    Log Result
                    <CheckCircle2 className="w-4 h-4" />
                 </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* History Archive */}
      <div className="glass-card p-12 bg-white/40 border-white/20 shadow-2xl shadow-black/5">
        <div className="flex items-center justify-between mb-12">
          <h3 className="text-xl font-black text-[#2C3639] tracking-tight flex items-center gap-4 italic">
            <Database className="w-6 h-6 text-primary" />
            Neural Archive
          </h3>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#5C675D]/40">Secured History</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[#5C675D]/40 border-b border-[#5C675D]/10 text-[11px] uppercase tracking-[0.3em] font-black">
                <th className="pb-8">Vocal Session</th>
                <th className="pb-8">Timestamp</th>
                <th className="pb-8">Stability audit</th>
                <th className="pb-8">Sentiment</th>
                <th className="pb-8"></th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { type: "Morning Baseline", date: "May 12, 2026", score: 92, emotion: "Resilient" },
                { type: "Crisis Support", date: "May 11, 2026", score: 28, emotion: "Distressed" },
                { type: "Evening Reflection", date: "May 10, 2026", score: 76, emotion: "Grounded" },
              ].map((row, i) => (
                <tr key={i} className="border-b border-[#5C675D]/5 last:border-0 hover:bg-white transition-all cursor-pointer group">
                  <td className="py-8 font-black text-[#2C3639] flex items-center gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500">
                      <FileAudio className="w-5 h-5 text-inherit" />
                    </div>
                    <span className="tracking-tight italic">{row.type}</span>
                  </td>
                  <td className="py-8 text-text-secondary font-medium">{row.date}</td>
                  <td className="py-8 text-text-secondary">
                    <div className="flex items-center gap-4">
                      <div className="w-28 h-2 bg-primary/5 rounded-full overflow-hidden hidden md:block border border-[#5C675D]/5">
                        <div className={cn(
                          "h-full transition-all duration-1000",
                          row.score > 50 ? "bg-primary" : "bg-accent-red shadow-lg shadow-accent-red/20"
                        )} style={{ width: `${row.score}%` }} />
                      </div>
                      <span className={cn("font-black text-xs", row.score > 50 ? "text-primary" : "text-accent-red")}>{row.score}%</span>
                    </div>
                  </td>
                  <td className="py-8">
                    <span className={cn("px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border", 
                      row.score > 50 ? "bg-primary/5 border-primary/10 text-primary" : "bg-accent-red/5 border-accent-red/10 text-accent-red")}>
                      {row.emotion}
                    </span>
                  </td>
                  <td className="py-8 text-right">
                    <button className="w-10 h-10 rounded-xl bg-[#2C3639] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform group-hover:scale-110 shadow-lg shadow-black/20">
                      <Play className="w-4 h-4 fill-current ml-1" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

