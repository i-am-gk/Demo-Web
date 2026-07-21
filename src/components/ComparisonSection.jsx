import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, MinusCircle, Crown, Swords, Zap } from 'lucide-react';

const FEATURES = [
  '100% Offline Capability',
  'Real-Time Object Detection',
  'Offline OCR (Text Reading)',
  'Custom Gesture Recognition',
  'Intelligent Voice Assistant'
];

const APPS = [
  {
    name: 'TapTapSee',
    color: '#64748b',
    border: 'rgba(100, 116, 139, 0.2)',
    bg: 'rgba(15, 23, 42, 0.4)',
    scale: 0.9,
    delay: 0.2,
    features: [
      { type: 'no', text: 'Cloud Only' },
      { type: 'partial', text: 'Delayed (Cloud)' },
      { type: 'partial', text: 'Basic (Cloud)' },
      { type: 'no', text: 'Not Available' },
      { type: 'no', text: 'Basic VoiceOver' },
    ]
  },
  {
    name: 'Aural Sight',
    color: '#0ea5e9',
    border: 'rgba(14, 165, 233, 0.5)',
    bg: 'rgba(15, 23, 42, 0.8)',
    scale: 1.05,
    delay: 0.5, // pops slightly after others
    isMain: true,
    features: [
      { type: 'yes', text: 'Fully On-Device' },
      { type: 'yes', text: 'Millisecond Speeds' },
      { type: 'yes', text: 'Instant & Accurate' },
      { type: 'yes', text: 'Tailored for Blind' },
      { type: 'yes', text: 'Advanced AI Dialog' },
    ]
  },
  {
    name: 'Seeing AI',
    color: '#64748b',
    border: 'rgba(100, 116, 139, 0.2)',
    bg: 'rgba(15, 23, 42, 0.4)',
    scale: 0.9,
    delay: 0.3,
    features: [
      { type: 'partial', text: 'Hybrid / Partial' },
      { type: 'yes', text: 'Supported' },
      { type: 'yes', text: 'Supported' },
      { type: 'no', text: 'Not Available' },
      { type: 'partial', text: 'Basic Prompts' },
    ]
  }
];

function FeatureIcon({ type }) {
  if (type === 'yes') return <CheckCircle2 size={20} className="text-cyan-400" />;
  if (type === 'no') return <XCircle size={20} className="text-red-400" />;
  if (type === 'partial') return <MinusCircle size={20} className="text-amber-400" />;
  return <div className="w-2 h-2 rounded-full bg-slate-500" />;
}

export default function ComparisonSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1, 
      transition: { type: 'spring', bounce: 0.4, duration: 0.8 } 
    }
  };

  const featureVariants = {
    hidden: { opacity: 0, x: -30 },
    show: { 
      opacity: 1, 
      x: 0, 
      transition: { type: 'spring', duration: 0.8 }
    }
  };

  return (
    <section id="comparison" className="relative py-32 overflow-hidden" style={{ zIndex: 1 }}>
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-cyan-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', bounce: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs font-medium mb-6"
          >
            <Swords size={14} className="text-cyan-400" />
            Competitive Analysis
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6"
          >
            The Ultimate <span className="gradient-text">Advantage</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            Aural Sight leaps ahead by offering <span className="text-white font-medium">exclusive Custom Gesture Recognition</span> and keeping critical intelligent features 100% offline.
          </motion.p>
        </div>

        {/* Desktop Comparison Grid (Hidden on Mobile) */}
        <div className="hidden lg:block relative">
          
          <div className="grid grid-cols-4 gap-4 items-end mb-10">
            <div className="text-slate-500 text-sm font-semibold tracking-wider uppercase pb-4 pl-4">Core Features</div>
            {APPS.map((app) => (
              <motion.div
                key={app.name}
                initial={{ opacity: 0, y: 40, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: app.delay, type: 'spring', bounce: 0.4 }}
                className="text-center pb-6 relative"
              >
                {app.isMain && (
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: app.delay + 0.3, type: 'spring', bounce: 0.6 }}
                    className="absolute -top-14 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
                  >
                    <Crown className="text-cyan-400 drop-shadow-[0_0_12px_rgba(6,182,212,1)]" size={36} />
                    <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest bg-cyan-900/40 px-2 py-0.5 rounded border border-cyan-500/30">Winner</span>
                  </motion.div>
                )}
                <h3 className={`text-2xl font-black transition-all duration-300 ${app.isMain ? 'gradient-text text-[2rem] drop-shadow-lg' : 'text-slate-400'}`}>
                  {app.name}
                </h3>
              </motion.div>
            ))}
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-5"
          >
            {FEATURES.map((feature, fIndex) => (
              <motion.div
                variants={featureVariants}
                key={feature}
                className="grid grid-cols-4 gap-4 items-stretch group"
              >
                {/* Feature Name */}
                <div className="flex items-center p-5 rounded-2xl bg-white/[0.02] border border-white/5 group-hover:bg-white/[0.04] group-hover:border-white/10 transition-colors relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="text-slate-300 font-medium pl-2">{feature}</span>
                </div>
                
                {/* App Feature Cells */}
                {APPS.map((app) => {
                  const feat = app.features[fIndex];
                  return (
                    <motion.div
                      key={app.name}
                      whileHover={app.isMain ? { scale: 1.05, y: -2 } : { scale: 1.02 }}
                      className={`flex flex-col items-center justify-center p-5 rounded-2xl text-center relative overflow-hidden transition-all duration-300 ${
                        app.isMain 
                          ? 'bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-2 border-cyan-500/40 shadow-[0_0_30px_rgba(6,182,212,0.15)] z-10' 
                          : 'bg-slate-900/50 border border-slate-800/50 opacity-60 hover:opacity-100'
                      }`}
                    >
                      {app.isMain && (
                        <motion.div 
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12"
                          animate={{ x: ['-100%', '200%'] }}
                          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                        />
                      )}
                      
                      <motion.div 
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: app.delay + (fIndex * 0.1) + 0.3, type: 'spring' }}
                      >
                        <FeatureIcon type={feat.type} />
                      </motion.div>
                      
                      <span className={`mt-2.5 text-sm font-semibold tracking-wide ${
                        app.isMain ? 'text-cyan-50' : 'text-slate-400'
                      }`}>
                        {feat.text}
                      </span>
                    </motion.div>
                  );
                })}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile/Tablet Cards (Hidden on Desktop) */}
        <div className="lg:hidden flex flex-col gap-10">
          {/* Main App First */}
          {[APPS[1], APPS[0], APPS[2]].map((app, i) => (
            <motion.div
              key={app.name}
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, type: 'spring', bounce: 0.4 }}
              className={`rounded-3xl p-6 relative ${
                app.isMain 
                  ? 'bg-gradient-to-b from-blue-900/40 to-slate-900 border-2 border-cyan-500/40 shadow-[0_0_40px_rgba(6,182,212,0.25)]' 
                  : 'bg-slate-900/50 border border-slate-800/50'
              }`}
            >
              {app.isMain && (
                <motion.div 
                  initial={{ y: -10, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                  className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 rounded-full p-2.5 border-2 border-cyan-500/50 shadow-[0_0_25px_rgba(6,182,212,0.6)] flex items-center justify-center"
                >
                   <Crown className="text-cyan-400" size={28} />
                </motion.div>
              )}
              
              <h3 className={`text-center text-3xl font-black mb-8 ${app.isMain ? 'gradient-text mt-4' : 'text-slate-300'}`}>
                {app.name}
              </h3>
              
              <div className="space-y-4">
                {FEATURES.map((feature, fIndex) => {
                  const feat = app.features[fIndex];
                  return (
                    <div key={feature} className="flex justify-between items-center border-b border-white/5 pb-4 last:border-0 last:pb-0">
                      <span className={`text-sm ${app.isMain ? 'text-slate-300 font-medium' : 'text-slate-500'}`}>{feature}</span>
                      <div className="flex items-center gap-2.5 text-right bg-black/20 px-3 py-1.5 rounded-lg">
                        <span className={`text-sm font-semibold ${app.isMain ? 'text-white' : 'text-slate-400'}`}>
                          {feat.text}
                        </span>
                        <FeatureIcon type={feat.type} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
