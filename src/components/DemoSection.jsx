import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ExternalLink, Pause, Volume2, Maximize, ScanSearch, Type, Hand } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';

import objDetImg from '../assets/Object detection sample 1.jpeg';
import ocrImg from '../assets/OCR sample 1.jpeg';
import gestureImg from '../assets/Gesture1.jpeg';

export default function DemoSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [phase, setPhase] = useState(0); // 0: Object, 1: OCR, 2: Gesture

  useEffect(() => {
    let timer;
    if (isPlaying) {
      // 8 seconds per phase
      timer = setInterval(() => {
        setPhase((p) => {
          if (p >= 2) {
            // Video ends, pause and reset
            setIsPlaying(false);
            return 0;
          }
          return p + 1;
        });
      }, 8000);
    } else {
      setPhase(0);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  return (
    <section id="demo" className="relative py-32 overflow-hidden" style={{ zIndex: 1 }}>
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/10 text-cyan-300 text-xs font-medium mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Live Demo Simulation
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6"
          >
            See Aural Sight<br />
            <span className="gradient-text">in Action</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            Watch this interactive simulation of how Aural Sight empowers visually impaired users with real-time AI assistance — entirely offline.
          </motion.p>
        </div>

        {/* Video Player */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="relative group"
        >
          {/* Glow backdrop */}
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 via-cyan-500/20 to-teal-500/20 rounded-3xl blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Glass frame */}
          <div className="relative glass rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
            {/* Top bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/5">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-4 py-1 rounded-full bg-white/5 text-slate-400 text-xs flex items-center gap-2">
                  <Play size={10} />
                  Aural Sight — Interactive Simulation
                </div>
              </div>
              <ExternalLink size={14} className="text-slate-600" />
            </div>

            {/* Simulated Video Player */}
            <div className="relative w-full overflow-hidden bg-slate-950" style={{ paddingBottom: '56.25%' }}>
              {!isPlaying ? (
                <div className="absolute inset-0 flex items-center justify-center cursor-pointer group/play" onClick={() => setIsPlaying(true)}>
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 opacity-90" />
                  
                  {/* Thumbnail background */}
                  <img src={objDetImg} alt="Thumbnail" className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm scale-105 group-hover/play:scale-110 transition-transform duration-1000" />
                  
                  <button 
                    className="relative z-10 w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white transition-all group-hover/play:scale-110 shadow-[0_0_50px_rgba(6,182,212,0.6)]"
                  >
                    <Play size={36} className="ml-2" fill="currentColor" />
                  </button>
                  <div className="absolute bottom-8 left-8 text-white font-black text-2xl z-10 drop-shadow-lg tracking-wide">
                    Aural Sight Official Tour
                    <div className="text-cyan-400 text-sm font-medium tracking-normal mt-1 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" /> Click to Play Simulation
                    </div>
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0 overflow-hidden bg-black">
                  <AnimatePresence mode="wait">
                    {/* PHASE 0: Object Detection */}
                    {phase === 0 && (
                      <motion.div 
                        key="phase-0" 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <img src={objDetImg} alt="Object Detection" className="absolute inset-0 w-full h-full object-cover opacity-40 blur-md scale-105" />
                        
                        <div className="relative z-10 flex gap-8 items-center h-full w-full max-w-4xl px-8">
                           {/* Phone Mockup */}
                           <motion.div 
                             className="relative w-64 h-[28rem] border-4 border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex-shrink-0 bg-black"
                             initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                             transition={{ type: 'spring', bounce: 0.4 }}
                           >
                             <img src={objDetImg} alt="Clear Object" className="absolute inset-0 w-full h-full object-cover" />
                             
                             {/* Scanning Line */}
                             <motion.div 
                               className="absolute top-0 left-0 w-full h-1 bg-cyan-400 shadow-[0_0_15px_#22d3ee]"
                               animate={{ top: ['0%', '100%', '0%'] }}
                               transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                             />
                             
                             {/* Bounding Box Simulation */}
                             <motion.div
                               initial={{ opacity: 0, scale: 0.8 }}
                               animate={{ opacity: 1, scale: 1 }}
                               transition={{ delay: 1.5, duration: 0.5 }}
                               className="absolute top-[30%] left-[20%] w-[60%] h-[40%] border-2 border-green-400 bg-green-400/10"
                             >
                               <span className="absolute -top-6 left-0 bg-green-400 text-black text-[10px] font-bold px-1.5 py-0.5">Person 98%</span>
                             </motion.div>
                           </motion.div>

                           {/* Info Side */}
                           <div className="flex-1 text-left">
                             <motion.div 
                               initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5 }}
                               className="inline-flex items-center gap-2 text-cyan-400 mb-4 bg-cyan-900/30 px-3 py-1.5 rounded-lg border border-cyan-500/20"
                             >
                               <ScanSearch size={18} /> Module 1: Object Detection
                             </motion.div>
                             <motion.h3 
                               initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.7 }}
                               className="text-4xl font-black text-white mb-4"
                             >
                               Real-time World Scanning
                             </motion.h3>
                             <motion.p 
                               initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.9 }}
                               className="text-slate-300 text-lg mb-8"
                             >
                               Instantly identifies everyday objects and estimates distances to help users navigate their surroundings safely.
                             </motion.p>
                             
                             {/* Voice feedback simulation */}
                             <motion.div 
                               initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2 }}
                               className="glass border border-blue-500/30 rounded-xl p-4 inline-block"
                             >
                               <div className="text-xs text-blue-400 font-medium mb-1">Voice Feedback Active</div>
                               <div className="text-white text-lg flex items-center gap-2">
                                 <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                                 <TypeAnimation sequence={['"Person detected, 2 meters ahead"']} speed={50} cursor={false} />
                               </div>
                             </motion.div>
                           </div>
                        </div>
                      </motion.div>
                    )}
                    
                    {/* PHASE 1: OCR */}
                    {phase === 1 && (
                      <motion.div 
                        key="phase-1" 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <img src={ocrImg} alt="OCR Reading" className="absolute inset-0 w-full h-full object-cover opacity-40 blur-md scale-105" />
                        
                        <div className="relative z-10 flex flex-row-reverse gap-8 items-center h-full w-full max-w-4xl px-8">
                           {/* Phone Mockup */}
                           <motion.div 
                             className="relative w-64 h-[28rem] border-4 border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex-shrink-0 bg-black"
                             initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                             transition={{ type: 'spring', bounce: 0.4 }}
                           >
                             <img src={ocrImg} alt="Clear Text" className="absolute inset-0 w-full h-full object-cover grayscale opacity-50" />
                             
                             <motion.div
                               initial={{ height: 0 }} animate={{ height: '100%' }} transition={{ duration: 4, ease: "linear" }}
                               className="absolute top-0 left-0 w-full overflow-hidden"
                             >
                               <img src={ocrImg} alt="Revealed Text" className="w-full h-[28rem] object-cover" />
                               <div className="absolute bottom-0 w-full h-1 bg-yellow-400 shadow-[0_0_15px_#facc15]" />
                             </motion.div>
                           </motion.div>

                           {/* Info Side */}
                           <div className="flex-1 text-left">
                             <motion.div 
                               initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5 }}
                               className="inline-flex items-center gap-2 text-yellow-400 mb-4 bg-yellow-900/30 px-3 py-1.5 rounded-lg border border-yellow-500/20"
                             >
                               <Type size={18} /> Module 2: OCR Reading
                             </motion.div>
                             <motion.h3 
                               initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.7 }}
                               className="text-4xl font-black text-white mb-4"
                             >
                               Extracts Text Offline
                             </motion.h3>
                             <motion.p 
                               initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.9 }}
                               className="text-slate-300 text-lg mb-8"
                             >
                               Reads signs, documents, and labels instantly without requiring any internet connection.
                             </motion.p>
                             
                             <motion.div 
                               initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.5 }}
                               className="bg-black/60 border border-yellow-500/30 rounded-xl p-5"
                             >
                               <div className="text-white text-lg font-mono">
                                 <TypeAnimation sequence={['Reading: "CAUTION - WET FLOOR..."']} speed={40} cursor={true} />
                               </div>
                             </motion.div>
                           </div>
                        </div>
                      </motion.div>
                    )}

                    {/* PHASE 2: Gesture */}
                    {phase === 2 && (
                      <motion.div 
                        key="phase-2" 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <img src={gestureImg} alt="Gesture Control" className="absolute inset-0 w-full h-full object-cover opacity-30 blur-md scale-105" />
                        
                        <div className="relative z-10 flex gap-12 items-center h-full w-full max-w-4xl px-8">
                           {/* Icon Mockup */}
                           <motion.div 
                             className="w-72 h-72 rounded-full border-4 border-teal-500/50 flex flex-col items-center justify-center bg-teal-500/10 shadow-[0_0_50px_rgba(20,184,166,0.2)] flex-shrink-0"
                             animate={{ scale: [1, 1.05, 1], borderColor: ['rgba(20,184,166,0.3)', 'rgba(20,184,166,0.8)', 'rgba(20,184,166,0.3)'] }}
                             transition={{ duration: 2, repeat: Infinity }}
                           >
                             <Hand size={80} className="text-teal-400 mb-4" />
                             <motion.div 
                               className="text-teal-300 font-bold bg-teal-950/80 px-4 py-2 rounded-full border border-teal-500/50"
                               initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
                             >
                               Open Palm Detected
                             </motion.div>
                           </motion.div>

                           {/* Info Side */}
                           <div className="flex-1 text-left">
                             <motion.div 
                               initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5 }}
                               className="inline-flex items-center gap-2 text-teal-400 mb-4 bg-teal-900/30 px-3 py-1.5 rounded-lg border border-teal-500/20"
                             >
                               <Hand size={18} /> Module 3: Gesture Control
                             </motion.div>
                             <motion.h3 
                               initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.7 }}
                               className="text-4xl font-black text-white mb-4"
                             >
                               Touch-Free Navigation
                             </motion.h3>
                             <motion.p 
                               initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.9 }}
                               className="text-slate-300 text-lg mb-8"
                             >
                               Control the app completely hands-free using intuitive hand gestures recognized by the camera.
                             </motion.p>

                             <motion.div 
                               initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }}
                               className="flex items-center gap-4 bg-slate-900 border border-teal-500/30 rounded-xl p-4"
                             >
                               <div className="w-12 h-12 rounded-full bg-teal-500/20 flex items-center justify-center text-teal-400">
                                 <Play fill="currentColor" size={20} />
                               </div>
                               <div>
                                 <div className="text-teal-400 font-bold text-lg">Action Triggered</div>
                                 <div className="text-slate-400 text-sm">Playback Resumed</div>
                               </div>
                             </motion.div>
                           </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Video Controls overlay */}
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-black to-transparent flex items-center px-6 gap-6 z-20"
                  >
                    <button onClick={() => setIsPlaying(false)} className="text-white hover:text-cyan-400 transition-colors">
                       <Pause size={20} fill="currentColor" />
                    </button>
                    <div className="h-1.5 flex-1 bg-white/20 rounded-full overflow-hidden relative cursor-pointer group/bar">
                       <motion.div 
                         className="absolute top-0 left-0 bottom-0 bg-cyan-400 relative"
                         initial={{ width: '0%' }}
                         animate={{ width: '100%' }}
                         transition={{ duration: 24, ease: 'linear' }} 
                         key={isPlaying ? 'playing' : 'stopped'}
                       >
                         <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full scale-0 group-hover/bar:scale-100 transition-transform shadow-lg" />
                       </motion.div>
                    </div>
                    <div className="text-xs text-slate-300 font-mono tracking-widest">
                       00:0{phase * 8} / 00:24
                    </div>
                    <Volume2 size={20} className="text-white hover:text-cyan-400 cursor-pointer transition-colors" />
                    <Maximize size={20} className="text-white hover:text-cyan-400 cursor-pointer transition-colors" />
                  </motion.div>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Feature highlights below video */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="grid sm:grid-cols-3 gap-4 mt-8"
        >
          {[
            { icon: <ScanSearch size={20} className="text-cyan-400"/>, label: 'Object Detection', time: '0:00' },
            { icon: <Type size={20} className="text-yellow-400"/>, label: 'OCR Reading', time: '0:08' },
            { icon: <Hand size={20} className="text-teal-400"/>, label: 'Gesture Control', time: '0:16' },
          ].map((item) => (
            <div key={item.label} className="glass-card rounded-2xl p-4 flex items-center gap-3 text-sm hover:bg-white/5 transition-colors cursor-pointer">
              <span className="w-10 h-10 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center shadow-inner">
                {item.icon}
              </span>
              <div>
                <div className="text-white font-medium">{item.label}</div>
                <div className="text-slate-500 text-xs">Simulated at {item.time}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
