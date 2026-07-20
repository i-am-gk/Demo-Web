import { motion } from 'framer-motion';
import { Mic, Camera, FileText, Hand, Volume2, Vibrate } from 'lucide-react';

const FEATURES = [
  {
    icon: Mic,
    title: 'Voice Assistant',
    subtitle: 'Custom Wake Word',
    desc: 'Say "Hey Alexa" to activate fully offline voice commands. Natural language processing understands complex requests.',
    color: 'from-blue-600 to-blue-800',
    glow: 'rgba(37,99,235,0.4)',
    tags: ['Offline', 'NLP', 'Custom Commands'],
  },
  {
    icon: Camera,
    title: 'Object Detection',
    subtitle: 'TensorFlow Lite AI',
    desc: 'Identifies 80+ everyday objects in real-time using on-device machine learning with distance estimation.',
    color: 'from-cyan-600 to-cyan-800',
    glow: 'rgba(6,182,212,0.4)',
    tags: ['COCO Dataset', 'Real-time', 'Distance'],
  },
  {
    icon: FileText,
    title: 'OCR Text Reader',
    subtitle: 'Google ML Kit',
    desc: 'Instantly reads text from any surface — medicine labels, signs, menus — and speaks it aloud.',
    color: 'from-teal-600 to-teal-800',
    glow: 'rgba(20,184,166,0.4)',
    tags: ['ML Kit', 'Multi-language', 'Read-aloud'],
  },
  {
    icon: Hand,
    title: 'Gesture Recognition',
    subtitle: 'MediaPipe Hands',
    desc: 'Control the entire app with hand gestures — no need to touch the screen. 8 gesture commands supported.',
    color: 'from-indigo-600 to-indigo-800',
    glow: 'rgba(99,102,241,0.4)',
    tags: ['MediaPipe', '8 Gestures', 'Hands-Free'],
  },
  {
    icon: Volume2,
    title: 'Audio Feedback',
    subtitle: 'Text-to-Speech',
    desc: 'Every action is confirmed with clear voice feedback, so users always know the current state.',
    color: 'from-purple-600 to-purple-800',
    glow: 'rgba(147,51,234,0.4)',
    tags: ['TTS', 'Instant', 'Clear'],
  },
  {
    icon: Vibrate,
    title: 'Haptic Feedback',
    subtitle: 'Tactile Confirmation',
    desc: 'Vibration patterns provide additional confirmation, ensuring critical alerts are never missed.',
    color: 'from-sky-600 to-sky-800',
    glow: 'rgba(14,165,233,0.4)',
    tags: ['Haptic', 'Patterns', 'Accessible'],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } },
};

function FeatureCard({ feature }) {
  const Icon = feature.icon;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="glass-card rounded-2xl p-6 flex flex-col gap-4 group cursor-default"
      style={{ '--glow': feature.glow }}
    >
      {/* Icon */}
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
        style={{ boxShadow: `0 8px 32px ${feature.glow}` }}>
        <Icon size={24} className="text-white" />
      </div>

      {/* Text */}
      <div>
        <div className="text-xs font-medium text-slate-500 mb-1">{feature.subtitle}</div>
        <h3 className="text-white font-bold text-lg mb-2">{feature.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {feature.tags.map((tag) => (
          <span key={tag} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400 text-xs font-medium group-hover:border-white/20 transition-colors">
            {tag}
          </span>
        ))}
      </div>

      {/* Animated border */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: `inset 0 0 0 1px ${feature.glow}` }} />
    </motion.div>
  );
}

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-32 overflow-hidden" style={{ zIndex: 1 }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-300 text-xs font-medium mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Core Features
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6"
          >
            Everything You Need<br />
            <span className="gradient-text">Built Right In</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            Six powerful AI modules working together to create a comprehensive accessibility platform — entirely offline.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
