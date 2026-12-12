import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Navigation, BookOpen, Eye, User, Crosshair, Pill, Package, Compass } from 'lucide-react';

const STATS = [
  { value: 43, suffix: 'M+', label: 'People Worldwide Living with Blindness', color: 'text-blue-400' },
  { value: 253, suffix: 'M+', label: 'People with Visual Impairment Globally', color: 'text-cyan-400' },
  { value: 90, suffix: '%', label: 'Cases are Preventable or Treatable', color: 'text-teal-400' },
  { value: 1, suffix: ' in 5', label: 'Visually Impaired Lack Assistive Technology', color: 'text-indigo-400' },
];

const CHALLENGES = [
  { icon: Navigation, label: 'Safe Navigation', desc: 'Avoiding obstacles and hazards in unfamiliar environments' },
  { icon: BookOpen, label: 'Reading Text', desc: 'Medicine labels, menus, signs, and printed documents' },
  { icon: Eye, label: 'Recognizing Objects', desc: 'Identifying everyday items without assistance' },
  { icon: User, label: 'Daily Independence', desc: 'Managing tasks without constant reliance on others' },
  { icon: Crosshair, label: 'Crossing Roads', desc: 'Navigating traffic and pedestrian signals safely' },
  { icon: Pill, label: 'Medicine Labels', desc: 'Reading prescriptions and dosage instructions' },
  { icon: Package, label: 'Personal Belongings', desc: 'Locating misplaced items around the home' },
  { icon: Compass, label: 'Orientation', desc: 'Maintaining spatial awareness in new places' },
];

function useCounterAnimation(target, duration, shouldStart) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!shouldStart) return;
    let startTime = null;
    let rafId = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [shouldStart, target, duration]);
  return count;
}

function StatCard({ stat, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const count = useCounterAnimation(stat.value, 2 + index * 0.2, isInView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass-card rounded-2xl p-6 text-center"
    >
      <div className={`text-4xl font-black ${stat.color} mb-2`}>
        {count}{stat.suffix}
      </div>
      <div className="text-slate-400 text-sm leading-relaxed">{stat.label}</div>
    </motion.div>
  );
}

function ChallengeIcon({ item, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });
  const Icon = item.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="flex flex-col items-center gap-2 p-4 rounded-xl glass-card group cursor-default"
    >
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/20 to-cyan-500/20 border border-blue-500/20 flex items-center justify-center group-hover:border-cyan-400/50 group-hover:shadow-lg group-hover:shadow-cyan-500/20 transition-all duration-300">
        <Icon size={20} className="text-cyan-400" />
      </div>
      <div className="text-center">
        <div className="text-white text-xs font-semibold">{item.label}</div>
        <div className="text-slate-500 text-xs mt-0.5 leading-tight">{item.desc}</div>
      </div>
    </motion.div>
  );
}

export default function ProblemSection() {
  const titleRef = useRef(null);
  const isInView = useInView(titleRef, { once: true, margin: '-100px' });

  return (
    <section id="problem" className="relative py-32 overflow-hidden" style={{ zIndex: 1 }}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/80 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={titleRef} className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-500/20 bg-red-500/10 text-red-300 text-xs font-medium mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
            The Problem
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6"
          >
            Imagine Living in a World<br />
            <span className="gradient-text">You Cannot See</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            Millions of visually impaired individuals face daily challenges navigating a world designed for the sighted. Most existing solutions require internet access, cloud processing, and offer limited functionality.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-2">Daily Challenges They Face</h3>
          <p className="text-slate-400 text-sm">Every day brings unique obstacles for visually impaired individuals</p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {CHALLENGES.map((item, i) => (
            <ChallengeIcon key={item.label} item={item} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 glass rounded-3xl p-8 border border-white/5 text-center"
        >
          <div className="text-6xl mb-4">🦯</div>
          <blockquote className="text-xl sm:text-2xl text-slate-300 italic max-w-2xl mx-auto leading-relaxed">
            "The world is full of information, but for visually impaired individuals, accessing it independently remains a significant challenge."
          </blockquote>
          <div className="mt-4 text-slate-500 text-sm">— The Motivation Behind Aural Sight</div>
        </motion.div>
      </div>
    </section>
  );
}
