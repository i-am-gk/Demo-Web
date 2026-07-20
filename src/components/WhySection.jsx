import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';

const EXISTING = [
  { label: 'Internet Required', bad: true },
  { label: 'Cloud Processing', bad: true },
  { label: 'Limited Voice Commands', bad: true },
  { label: 'Generic AI Models', bad: true },
  { label: 'Privacy Concerns', bad: true },
  { label: 'No Gesture Support', bad: true },
  { label: 'Subscription Required', bad: true },
];

const AURAL = [
  { label: '100% Offline', good: true },
  { label: 'On-Device AI Processing', good: true },
  { label: 'Custom Wake Word', good: true },
  { label: 'TensorFlow Lite Models', good: true },
  { label: 'Privacy Friendly', good: true },
  { label: 'Full Gesture Recognition', good: true },
  { label: 'Completely Free', good: true },
];

function CompareCard({ title, subtitle, items, isGood, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: isGood ? 40 : -40, y: 20 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] }}
      className={`relative rounded-3xl p-8 flex flex-col gap-5 overflow-hidden ${
        isGood
          ? 'bg-gradient-to-br from-blue-950/80 to-cyan-950/60 border border-cyan-500/30'
          : 'bg-gradient-to-br from-slate-900/80 to-slate-800/60 border border-white/10'
      }`}
      style={isGood ? { boxShadow: '0 0 60px rgba(6,182,212,0.15), 0 0 120px rgba(37,99,235,0.08)' } : {}}
    >
      {/* Glow background for Aural Sight */}
      {isGood && (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-cyan-500/5 pointer-events-none" />
      )}

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className={`text-xs font-semibold uppercase tracking-widest mb-1 ${isGood ? 'text-cyan-400' : 'text-slate-500'}`}>
            {subtitle}
          </div>
          <h3 className={`text-2xl font-black ${isGood ? 'gradient-text' : 'text-slate-300'}`}>{title}</h3>
        </div>
        {isGood && (
          <div className="px-3 py-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-bold shadow-lg shadow-blue-500/30">
            ✦ Recommended
          </div>
        )}
      </div>

      {/* Items */}
      <div className="flex flex-col gap-3">
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, x: isGood ? 20 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: delay + i * 0.07 }}
            className="flex items-center gap-3"
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
              isGood
                ? 'bg-gradient-to-br from-cyan-500 to-teal-500 shadow-sm shadow-cyan-500/40'
                : 'bg-red-500/20 border border-red-500/30'
            }`}>
              {isGood
                ? <Check size={12} className="text-white" strokeWidth={3} />
                : <X size={12} className="text-red-400" strokeWidth={3} />
              }
            </div>
            <span className={`text-sm ${isGood ? 'text-white font-medium' : 'text-slate-400'}`}>{item.label}</span>
          </motion.div>
        ))}
      </div>

      {/* Bottom badge */}
      {!isGood && (
        <div className="mt-auto pt-4 border-t border-white/5">
          <div className="text-slate-600 text-xs text-center">Generic Accessibility Apps</div>
        </div>
      )}
      {isGood && (
        <div className="mt-auto pt-4 border-t border-cyan-500/20">
          <div className="text-center">
            <span className="text-cyan-300 text-xs font-medium">Built with Flutter • TensorFlow Lite • MediaPipe</span>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default function WhySection() {
  return (
    <section id="why" className="relative py-32 overflow-hidden" style={{ zIndex: 1 }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/10 text-indigo-300 text-xs font-medium mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
            Why Aural Sight
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6"
          >
            We Built What<br />
            <span className="gradient-text">Others Didn't.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            Most assistive apps require constant internet access and cloud dependencies. Aural Sight delivers everything on-device.
          </motion.p>
        </div>

        {/* Comparison cards */}
        <div className="grid lg:grid-cols-2 gap-6">
          <CompareCard
            title="Existing Apps"
            subtitle="The Status Quo"
            items={EXISTING}
            isGood={false}
            delay={0.1}
          />
          <CompareCard
            title="Aural Sight"
            subtitle="Our Innovation"
            items={AURAL}
            isGood={true}
            delay={0.2}
          />
        </div>
      </div>
    </section>
  );
}
