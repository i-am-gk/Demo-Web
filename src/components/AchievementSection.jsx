import { motion } from 'framer-motion';
import { Trophy, ExternalLink, Award } from 'lucide-react';

export default function AchievementSection() {
  return (
    <section id="achievement" className="relative py-20 overflow-hidden" style={{ zIndex: 1 }}>
      {/* Subtle ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[260px] bg-gradient-to-r from-amber-500/10 via-blue-600/10 to-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="relative rounded-3xl overflow-hidden border border-amber-500/30 bg-slate-900/75 backdrop-blur-xl p-8 sm:p-10 shadow-2xl"
          style={{ boxShadow: '0 0 60px rgba(245, 158, 11, 0.1), 0 20px 60px rgba(0, 0, 0, 0.4)' }}
        >
          {/* Top accent border */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent pointer-events-none" />

          {/* Corner spotlight */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at 15% 20%, rgba(245, 158, 11, 0.12) 0%, transparent 55%)',
            }}
          />

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            {/* Trophy Emblem */}
            <div className="relative flex-shrink-0">
              <motion.div
                animate={{ opacity: [0.5, 0.9, 0.5], scale: [1, 1.08, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-2xl bg-amber-500/20 blur-xl pointer-events-none"
              />
              <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-amber-500/20 via-slate-900 to-cyan-500/20 border border-amber-400/40 flex items-center justify-center shadow-xl">
                <Trophy size={40} className="text-amber-400 drop-shadow-[0_0_12px_rgba(245,158,11,0.5)]" />
                <span className="absolute -top-2.5 -right-2.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 text-xs font-black shadow-lg">
                  4th
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
                <Award size={12} />
                FYP Competition Recognition
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight mb-3">
                Secured <span className="gradient-text">4th Position</span> in Final Year Project Competition
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                Evaluated by industry-level judges, Aural Sight earned 4th position in the Final Year Project Competition. Find the official results published by the university below.
              </p>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                <a
                  href="https://fyp-evaluation.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2.5 text-white text-sm font-semibold px-6 py-3 rounded-full"
                >
                  <span className="relative z-10 inline-flex items-center gap-2">
                    View University Results
                    <ExternalLink size={15} />
                  </span>
                </a>
                <a
                  href="https://fyp-evaluation.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-cyan-400 hover:text-cyan-300 underline underline-offset-4 transition-colors"
                >
                  fyp-evaluation.vercel.app
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
