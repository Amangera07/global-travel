"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Mic, Plane, ArrowRight, Loader2, CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function AiPromoSection() {
  const [step, setStep] = useState(0);

  // Sequence the animation steps: 0 -> 1 -> 2 -> 3 -> 4 -> repeat
  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev >= 4 ? 0 : prev + 1));
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    // Ethereal seamless gradient background to blend perfectly with the upper section
    <section className="relative pt-10 pb-32 bg-gradient-to-b from-[#FAFAFA] via-[#FAFAFA] to-white overflow-hidden" id="itinerary">
      
      {/* Ethereal Floating Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         {/* Huge, incredibly soft golden mist */}
         <motion.div 
           animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
           transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
           className="absolute top-[10%] right-[10%] w-[800px] h-[800px] bg-[radial-gradient(circle,_rgba(212,175,55,0.07)_0%,_transparent_70%)] rounded-full blur-[80px]"
         />
         <motion.div 
           animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
           transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
           className="absolute bottom-[-10%] left-[-10%] w-[1000px] h-[1000px] bg-[radial-gradient(circle,_rgba(15,23,42,0.03)_0%,_transparent_70%)] rounded-full blur-[100px]"
         />
      </div>

      <div className="max-w-[90rem] mx-auto px-4 md:px-12 relative z-10">
        
        {/* Borderless, open layout instead of a boxed container */}
        <div className="w-full h-auto lg:h-[450px] flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          
          {/* Left Panel: Floating Ethereal Typography */}
          <div className="w-full lg:w-[45%] flex flex-col justify-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative"
            >
              <div className="flex items-center gap-6 mb-8">
                <div className="w-12 h-[1px] bg-[#D4AF37]/50" />
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#D4AF37]">The Nexus Engine</span>
              </div>

              <h2 className="text-5xl md:text-6xl lg:text-[5.5rem] font-serif text-[#0F172A] tracking-tight leading-[1.05] mb-8">
                Infinite <br />
                <span className="text-[#D4AF37] italic font-light relative">
                  possibilities
                  {/* Subtle ethereal glow under the text */}
                  <span className="absolute inset-0 bg-[#D4AF37] blur-[40px] opacity-20 -z-10" />
                </span>
                <span className="text-[#0F172A]">.</span>
              </h2>
              
              <p className="text-gray-500/80 text-base md:text-lg font-light leading-relaxed mb-10 max-w-md">
                Bypass the friction of traditional planning. Speak directly to our neural engine to architect flawlessly tailored global itineraries in absolute real-time.
              </p>

              <button className="group flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#0F172A] hover:text-[#D4AF37] transition-colors duration-500">
                <span className="w-10 h-10 rounded-full border border-[#0F172A]/20 flex items-center justify-center group-hover:border-[#D4AF37] transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </span>
                Initialize Request
              </button>
            </motion.div>
          </div>

          {/* Right Panel: The Floating Ethereal Glass Simulation */}
          <div className="w-full lg:w-[55%] h-full flex flex-col items-center justify-center relative">
            
            <div className="w-full max-w-2xl flex flex-col justify-center gap-6 relative">
              
              {/* Step 0 & 1: Floating Glass Voice Bubble */}
              <motion.div 
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="w-full md:w-[85%] self-end bg-white/60 backdrop-blur-3xl border border-white rounded-[2rem] p-6 shadow-[0_20px_40px_rgba(0,0,0,0.03),inset_0_1px_1px_rgba(255,255,255,1)]"
              >
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-white to-gray-50 border border-gray-100 flex items-center justify-center shrink-0 shadow-[0_5px_15px_rgba(0,0,0,0.05)] relative overflow-hidden">
                    {step === 0 && (
                      <>
                        <div className="absolute inset-0 rounded-full border border-[#D4AF37] animate-ping opacity-30" />
                        <Mic className="w-5 h-5 text-[#D4AF37] relative z-10" />
                      </>
                    )}
                    {step === 1 && (
                      <Loader2 className="w-5 h-5 text-[#D4AF37] animate-spin" />
                    )}
                    {step >= 2 && (
                      <CheckCircle2 className="w-5 h-5 text-[#D4AF37]" />
                    )}
                  </div>
                  
                  <div className="overflow-hidden flex-1">
                    <AnimatePresence mode="wait">
                      {step === 0 && (
                        <motion.p 
                          key="typing"
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 2, ease: "linear" }}
                          className="text-[#0F172A] text-lg font-serif italic whitespace-nowrap overflow-hidden pr-4"
                        >
                          "Charter a jet to Dubai. Find a yacht."
                        </motion.p>
                      )}
                      {step === 1 && (
                        <motion.p 
                          key="analyzing"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="text-gray-400 italic text-sm font-light"
                        >
                          Architecting logistics... verifying real-time global availability.
                        </motion.p>
                      )}
                      {step >= 2 && (
                        <motion.p 
                          key="done"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="text-[#0F172A]/50 text-lg font-serif italic"
                        >
                          "Charter a jet to Dubai. Find a yacht."
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>

              {/* Step 2, 3 & 4: Ethereal Frosted Glass Ticket */}
              <div className="h-[240px] w-full flex items-start">
                <AnimatePresence>
                  {step >= 2 && (
                    <motion.div 
                      initial={{ opacity: 0, y: 30, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full bg-white/40 backdrop-blur-3xl border border-white rounded-[2rem] p-8 shadow-[0_30px_60px_rgba(0,0,0,0.05),inset_0_2px_5px_rgba(255,255,255,1)] relative overflow-hidden"
                    >
                      {/* Subtle elegant watermark map inside the glass */}
                      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-no-repeat bg-center bg-cover pointer-events-none" />

                      <div className="relative z-10 flex flex-col h-full justify-between">
                        <div className="flex justify-between items-end mb-8">
                          <div>
                            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#D4AF37] mb-2 block">Itinerary Generated</span>
                            <h3 className="text-[#0F172A] font-serif text-3xl">Dubai Exclusive</h3>
                          </div>
                          <span className="text-[#0F172A] font-serif text-3xl tracking-tight">$112,000</span>
                        </div>

                        {/* Ethereal Flight Path */}
                        <div className="w-full h-16 relative flex items-center mb-8">
                           <div className="absolute left-0 w-3 h-3 rounded-full bg-white shadow-[0_0_10px_rgba(0,0,0,0.1)] border border-gray-100 z-10" />
                           <div className="absolute right-0 w-3 h-3 rounded-full bg-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.4)] border border-white z-10" />
                           
                           {/* Delicate Dashed Path */}
                           <svg className="absolute w-full h-full opacity-30" preserveAspectRatio="none" viewBox="0 0 400 50">
                              <path d="M 10 25 Q 200 -20 390 25" fill="none" stroke="#0F172A" strokeWidth="1" strokeDasharray="4,4" />
                           </svg>

                           {/* Animated Solid Gold Path */}
                           <svg className="absolute w-full h-full" preserveAspectRatio="none" viewBox="0 0 400 50">
                              <motion.path 
                                d="M 10 25 Q 200 -20 390 25" 
                                fill="none" 
                                stroke="#D4AF37" 
                                strokeWidth="2"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: step >= 3 ? 1 : 0 }}
                                transition={{ duration: 2, ease: "linear" }}
                              />
                           </svg>
                           
                           {/* Floating Plane */}
                           <motion.div
                             initial={{ left: "2.5%", top: "50%", rotate: 15, opacity: 1, x: 0 }}
                             animate={{ 
                               left: step >= 3 ? "97.5%" : "2.5%", 
                               top: step >= 3 ? ["50%", "30.3%", "16.25%", "7.8%", "5%", "7.8%", "16.25%", "30.3%", "50%"] : "50%",
                               rotate: step >= 3 ? [15, 22.5, 30, 37.5, 45, 52.5, 60, 67.5, 75] : 15,
                               x: step >= 3 ? -16 : 0,
                               opacity: step === 4 ? 0 : 1
                             }}
                             transition={{ 
                               left: { duration: 2, ease: "linear" },
                               top: { duration: 2, ease: "linear" },
                               rotate: { duration: 2, ease: "linear" },
                               opacity: { duration: 0.2 }
                             }}
                             className="absolute w-6 h-6 text-[#0F172A] flex items-center justify-center drop-shadow-[0_5px_10px_rgba(0,0,0,0.1)] z-20 -ml-3 -mt-3"
                           >
                             <Plane className="w-full h-full fill-[#0F172A]" />
                           </motion.div>

                           {/* Premium Success Message */}
                           <AnimatePresence>
                             {step === 4 && (
                               <motion.div
                                 initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                                 animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                 exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                                 transition={{ duration: 0.8, ease: "easeOut" }}
                                 className="absolute top-12 left-0 w-full flex justify-center z-30 pointer-events-none"
                               >
                                 <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-[#D4AF37] drop-shadow-[0_0_10px_rgba(212,175,55,0.4)]">
                                   Enjoy a flawless journey
                                 </span>
                               </motion.div>
                             )}
                           </AnimatePresence>
                        </div>

                        <div className="flex items-center justify-between border-t border-gray-200/50 pt-5">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Global 7500 • 3 Nights Yacht</span>
                          <button className="flex items-center gap-3 px-6 py-3 rounded-full bg-white border border-gray-100 text-[10px] font-bold uppercase tracking-[0.2em] text-[#0F172A] hover:text-[#D4AF37] hover:border-[#D4AF37]/50 shadow-[0_5px_15px_rgba(0,0,0,0.03)] transition-all duration-300 group">
                            Confirm Package <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                          </button>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
