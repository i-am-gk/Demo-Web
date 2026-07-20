import { motion } from 'framer-motion';

const TECHNOLOGIES = [
  { name: 'Flutter', emoji: '💙', desc: 'Mobile Framework', color: 'from-blue-500 to-cyan-500' },
  { name: 'Dart', emoji: '🎯', desc: 'Programming Language', color: 'from-cyan-500 to-blue-600' },
  { name: 'TensorFlow Lite', emoji: '🧠', desc: 'On-Device ML', color: 'from-orange-500 to-yellow-500' },
  { name: 'Python', emoji: '🐍', desc: 'Model Training', color: 'from-blue-600 to-yellow-500' },
  { name: 'Google ML Kit', emoji: '🔍', desc: 'OCR & Vision', color: 'from-blue-500 to-green-500' },
  { name: 'MediaPipe', emoji: '✋', desc: 'Gesture Recognition', color: 'from-teal-500 to-green-500' },
  { name: 'Hive Database', emoji: '🗄️', desc: 'Local Storage', color: 'from-yellow-500 to-orange-500' },
  { name: 'VS Code', emoji: '🖥️', desc: 'IDE', color: 'from-blue-500 to-blue-700' },
  { name: 'GitHub', emoji: '🐙', desc: 'Version Control', color: 'from-gray-600 to-gray-800' },
  { name: 'Google Colab', emoji: '📓', desc: 'Model Training', color: 'from-orange-500 to-yellow-400' },
  { name: 'Figma', emoji: '🎨', desc: 'UI Design', color: 'from-purple-500 to-pink-500' },
  { name: 'Shared Preferences', emoji: '⚙️', desc: 'App Settings', color: 'from-slate-500 to-slate-700' },
];

function TechCard({ tech, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ y: -8, scale: 1.05 }}
      className="glass-card rounded-2xl p-5 flex flex-col items-center gap-3 group cursor-default text-center"
    >
      {/* Icon circle */}
      <motion.div
        whileHover={{ rotate: [0, -10, 10, 0] }}
        transition={{ duration: 0.5 }}
        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${tech.color} flex items-center justify-center text-2xl shadow-lg group-hover:shadow-xl transition-shadow duration-300`}
        style={{ boxShadow: `0 8px 24px rgba(0,0,0,0.3)` }}
      >
        {tech.emoji}
      </motion.div>

      {/* Name */}
      <div>
        <div className="text-white font-bold text-sm leading-tight">{tech.name}</div>
        <div className="text-slate-500 text-xs mt-0.5">{tech.desc}</div>
      </div>

      {/* Animated underline glow on hover */}
      <motion.div
        initial={{ width: 0 }}
        whileHover={{ width: '60%' }}
        transition={{ duration: 0.3 }}
        className={`h-px bg-gradient-to-r ${tech.color} rounded-full`}
      />
    </motion.div>
  );
}

export default function TechnologiesSection() {
  return (
    <section id="technologies" className="relative py-32 overflow-hidden" style={{ zIndex: 1 }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/20 bg-purple-500/10 text-purple-300 text-xs font-medium mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
            Tech Stack
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6"
          >
            Built with the<br />
            <span className="gradient-text">Best Tools Available</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            A carefully chosen stack of modern technologies working together to deliver a seamless, offline-first accessibility experience.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {TECHNOLOGIES.map((tech, i) => (
            <TechCard key={tech.name} tech={tech} index={i} />
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-slate-600 text-sm">
            All processing happens <span className="text-cyan-400 font-medium">100% on-device</span> — no internet, no cloud, no privacy compromises.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
