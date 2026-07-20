import { motion } from 'framer-motion';
import { Play, ExternalLink } from 'lucide-react';

export default function DemoSection() {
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
            Live Demo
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
            Watch how Aural Sight empowers visually impaired users with real-time AI assistance — entirely offline.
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
                  Aural Sight — Demo Video
                </div>
              </div>
              <ExternalLink size={14} className="text-slate-600" />
            </div>

            {/* YouTube embed */}
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1&color=white"
                title="Aural Sight Demo"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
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
            { icon: '📷', label: 'Object Detection', time: '0:12' },
            { icon: '📄', label: 'OCR Reading', time: '1:24' },
            { icon: '✋', label: 'Gesture Control', time: '2:45' },
          ].map((item) => (
            <div key={item.label} className="glass-card rounded-2xl p-4 flex items-center gap-3 text-sm">
              <span className="text-xl">{item.icon}</span>
              <div>
                <div className="text-white font-medium">{item.label}</div>
                <div className="text-slate-500 text-xs">at {item.time}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
