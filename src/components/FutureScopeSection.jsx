import { motion } from 'framer-motion';
import { Globe, Brain, Shield, Zap, Users, Smartphone } from 'lucide-react';

const MILESTONES = [
  {
    phase: 'Phase 1',
    title: 'Multi-Language Support',
    desc: 'Expand voice commands and OCR to support Urdu, Arabic, and regional languages for broader accessibility.',
    icon: Globe,
    color: 'from-blue-600 to-blue-800',
    glow: '#2563EB',
    period: '2026 Q3',
  },
  {
    phase: 'Phase 2',
    title: 'Advanced AI Models',
    desc: 'Integration of custom-trained YOLO models for improved object detection accuracy in low-light conditions.',
    icon: Brain,
    color: 'from-cyan-600 to-cyan-800',
    glow: '#06B6D4',
    period: '2026 Q4',
  },
  {
    phase: 'Phase 3',
    title: 'Cloud Sync (Optional)',
    desc: 'Optional encrypted cloud backup for user preferences and accessibility profiles with zero-knowledge privacy.',
    icon: Shield,
    color: 'from-teal-600 to-teal-800',
    glow: '#14B8A6',
    period: '2027 Q1',
  },
  {
    phase: 'Phase 4',
    title: 'Real-time Navigation',
    desc: 'Offline GPS-based navigation with voice-guided turn-by-turn directions for safe outdoor travel.',
    icon: Zap,
    color: 'from-indigo-600 to-indigo-800',
    glow: '#6366F1',
    period: '2027 Q2',
  },
  {
    phase: 'Phase 5',
    title: 'Community Platform',
    desc: 'Open-source the core AI models and create a developer community for extending Aural Sight capabilities.',
    icon: Users,
    color: 'from-purple-600 to-purple-800',
    glow: '#9333EA',
    period: '2027 Q3',
  },
  {
    phase: 'Phase 6',
    title: 'Wearable Integration',
    desc: 'Extend Aural Sight to smart glasses and earbuds for a hands-free, always-on accessibility experience.',
    icon: Smartphone,
    color: 'from-sky-600 to-sky-800',
    glow: '#0EA5E9',
    period: '2027 Q4',
  },
];

function TimelineItem({ item, index }) {
  const Icon = item.icon;
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
      className={`flex flex-col md:items-center gap-6 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} relative`}
    >
      {/* Card */}
      <div className="flex-1 glass-card rounded-2xl p-6 group">
        <div
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold mb-3"
          style={{
            backgroundColor: `${item.glow}20`,
            border: `1px solid ${item.glow}40`,
            color: item.glow,
          }}
        >
          {item.phase}
          <span className="text-slate-400 font-normal">· {item.period}</span>
        </div>
        <div className="flex items-start gap-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 shadow-lg`}
            style={{ boxShadow: `0 4px 16px ${item.glow}40` }}>
            <Icon size={18} className="text-white" />
          </div>
          <div>
            <h3 className="text-white font-bold text-base mb-1">{item.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
          </div>
        </div>
      </div>

      {/* Center dot */}
      <div className="relative flex-shrink-0 hidden md:flex flex-col items-center">
        <motion.div
          whileInView={{
            boxShadow: [`0 0 0 0 ${item.glow}80`, `0 0 0 12px transparent`],
          }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
          className={`w-5 h-5 rounded-full bg-gradient-to-br ${item.color} z-10 relative`}
          style={{ boxShadow: `0 0 12px ${item.glow}60` }}
        />
      </div>

      {/* Spacer for alternating layout */}
      <div className="flex-1 hidden md:block" />
    </motion.div>
  );
}

export default function FutureScopeSection() {
  return (
    <section id="future" className="relative py-32 overflow-hidden" style={{ zIndex: 1 }}>
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-sky-500/20 bg-sky-500/10 text-sky-300 text-xs font-medium mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
            Future Scope
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6"
          >
            The Road<br />
            <span className="gradient-text">Ahead</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            Aural Sight is just the beginning. Here's our roadmap for making AI-powered accessibility available to everyone, everywhere.
          </motion.p>
        </div>

        {/* Timeline — vertical line */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-600/50 via-cyan-500/50 to-teal-500/50 hidden md:block" />

          <div className="flex flex-col gap-8">
            {MILESTONES.map((item, i) => (
              <TimelineItem key={item.phase} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
