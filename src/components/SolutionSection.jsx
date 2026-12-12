import { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const SCREENS = [
  {
    label: 'Home',
    icon: '🏠',
    bg: 'from-slate-900 to-slate-800',
    description: 'Central hub for all AI-powered accessibility features',
    features: ['Voice Command Activation', 'Quick Module Access', 'Status Indicators'],
  },
  {
    label: 'Object Detection',
    icon: '📷',
    bg: 'from-blue-950 to-slate-900',
    description: 'Real-time AI object identification using TensorFlow Lite',
    features: ['COCO Dataset (80+ objects)', 'Distance Estimation', 'Voice Announcement'],
  },
  {
    label: 'OCR Reader',
    icon: '📄',
    bg: 'from-cyan-950 to-slate-900',
    description: 'Extract and read text from any surface or document',
    features: ['Google ML Kit', 'Instant Read-aloud', 'Multi-language Support'],
  },
  {
    label: 'Gesture Recognition',
    icon: '✋',
    bg: 'from-teal-950 to-slate-900',
    description: 'Control the app hands-free with MediaPipe hand tracking',
    features: ['8 Gesture Commands', 'MediaPipe Hands', 'Haptic Feedback'],
  },
  {
    label: 'Voice Assistant',
    icon: '🎙️',
    bg: 'from-indigo-950 to-slate-900',
    description: 'Custom wake-word voice commands — fully offline',
    features: ['Hey Alexa Wake Word', 'Natural Language', '100% Offline'],
  },
  {
    label: 'Settings',
    icon: '⚙️',
    bg: 'from-slate-900 to-slate-800',
    description: 'Personalize language, feedback mode, and preferences',
    features: ['Language Selection', 'Feedback Mode', 'Offline First'],
  },
];

function PhoneMockup({ activeIndex }) {
  return (
    <div className="relative mx-auto" style={{ width: 260, height: 520 }}>
      {/* Glow */}
      <motion.div
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute inset-0 rounded-[3.5rem] blur-3xl bg-gradient-to-br from-blue-600/40 to-cyan-400/20 scale-110 pointer-events-none"
      />

      {/* Phone body */}
      <div className="relative w-full h-full rounded-[3rem] bg-gradient-to-br from-slate-700 to-slate-900 border border-white/10 shadow-2xl overflow-hidden">
        {/* Side buttons */}
        <div className="absolute -right-1 top-28 w-1.5 h-14 bg-slate-600 rounded-r-md" />
        <div className="absolute -left-1 top-24 w-1.5 h-9 bg-slate-600 rounded-l-md" />
        <div className="absolute -left-1 top-36 w-1.5 h-9 bg-slate-600 rounded-l-md" />

        {/* Screen */}
        <div className="absolute inset-2.5 rounded-[2.5rem] overflow-hidden bg-slate-950">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-6 bg-black rounded-b-3xl z-20 flex items-center justify-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-700" />
            <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className={`absolute inset-0 bg-gradient-to-br ${SCREENS[activeIndex].bg} flex flex-col p-5 pt-10`}
            >
              {/* Status bar */}
              <div className="flex items-center justify-between mb-4 text-white/40 text-xs">
                <span>9:41</span>
                <div className="flex gap-1 items-center">
                  <div className="w-3 h-2 bg-white/40 rounded-sm" />
                  <div className="w-2 h-2 bg-green-400 rounded-sm" />
                </div>
              </div>

              {/* Screen Icon */}
              <div className="text-4xl mb-2">{SCREENS[activeIndex].icon}</div>
              <div className="text-white font-bold text-base mb-1">{SCREENS[activeIndex].label}</div>
              <div className="text-white/50 text-xs mb-4 leading-relaxed">{SCREENS[activeIndex].description}</div>

              {/* Features */}
              <div className="flex flex-col gap-2 flex-1">
                {SCREENS[activeIndex].features.map((f, fi) => (
                  <motion.div
                    key={f}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: fi * 0.1 + 0.2 }}
                    className="flex items-center gap-2 text-xs"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                    <span className="text-white/70">{f}</span>
                  </motion.div>
                ))}
              </div>

              {/* Bottom bar */}
              <div className="mt-auto pt-3 border-t border-white/10 flex justify-center gap-4">
                {['◀', '●', '■'].map((icon, i) => (
                  <div key={i} className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white/40 text-xs">
                    {icon}
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default function SolutionSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;
    const timeout = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % SCREENS.length);
    }, 2500);
    return () => clearTimeout(timeout);
  }, [isInView, activeIndex]);

  return (
    <section id="solution" className="relative py-32 overflow-hidden" style={{ zIndex: 1 }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/10 text-cyan-300 text-xs font-medium mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            The Solution
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6"
          >
            One App. <span className="gradient-text">Six Superpowers.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            Scroll through the Aural Sight experience — each module is crafted to address a specific daily challenge.
          </motion.p>
        </div>

        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Phone */}
          <div className="flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <PhoneMockup activeIndex={activeIndex} />

              {/* Screen tabs below phone */}
              <div className="flex justify-center gap-2 mt-8 flex-wrap">
                {SCREENS.map((s, i) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer ${
                      i === activeIndex
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/30'
                        : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white border border-white/10'
                    }`}
                  >
                    {s.icon} {s.label}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Content */}
          <div className="space-y-4">
            {SCREENS.map((screen, i) => (
              <motion.div
                key={screen.label}
                role="button"
                tabIndex={0}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setActiveIndex(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(i);
                  }
                }}
                className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 ${
                  i === activeIndex
                    ? 'glass-card border-cyan-500/40 bg-cyan-500/5'
                    : 'glass-card hover:border-blue-500/30'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 ${
                    i === activeIndex ? 'bg-gradient-to-br from-blue-600 to-cyan-500' : 'bg-white/5'
                  }`}>
                    {screen.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className={`font-bold text-sm ${i === activeIndex ? 'text-white' : 'text-slate-300'}`}>
                        {screen.label}
                      </h3>
                      {i === activeIndex && (
                        <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs">Active</span>
                      )}
                    </div>
                    <p className="text-slate-500 text-xs leading-relaxed">{screen.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
