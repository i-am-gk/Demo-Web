import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Cpu, GitBranch, Speaker, ArrowDown } from 'lucide-react';

const PIPELINE_NODES = [
  {
    id: 'wakeword',
    label: 'Hey Alexa',
    sublabel: 'Wake Word Detected',
    icon: Mic,
    color: 'from-blue-600 to-blue-800',
    glow: '#2563EB',
    duration: 1200,
  },
  {
    id: 'voice',
    label: 'Voice Recognition',
    sublabel: 'Command Understood',
    icon: Mic,
    color: 'from-blue-500 to-cyan-600',
    glow: '#06B6D4',
    duration: 1000,
  },
  {
    id: 'ai',
    label: 'AI Decision Engine',
    sublabel: 'Processing Intent',
    icon: Cpu,
    color: 'from-cyan-600 to-teal-600',
    glow: '#14B8A6',
    duration: 1400,
  },
  {
    id: 'module',
    label: 'Module Selection',
    sublabel: 'Routing to Service',
    icon: GitBranch,
    color: 'from-teal-600 to-indigo-600',
    glow: '#6366F1',
    duration: 800,
  },
];

const MODULE_NODES = [
  { label: 'Object Detection', icon: '📷', color: 'from-blue-600 to-blue-800', glow: '#2563EB' },
  { label: 'OCR Reader', icon: '📄', color: 'from-cyan-600 to-cyan-800', glow: '#06B6D4' },
  { label: 'Gesture Recognition', icon: '✋', color: 'from-teal-600 to-teal-800', glow: '#14B8A6' },
];

const OUTPUT_NODE = {
  label: 'Text-to-Speech',
  sublabel: 'Audio Feedback Delivered',
  icon: Speaker,
  color: 'from-indigo-600 to-purple-600',
  glow: '#8B5CF6',
};

function PipelineNode({ node, isActive, index }) {
  const Icon = node.icon || null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="relative flex flex-col items-center"
    >
      <motion.div
        animate={isActive ? {
          boxShadow: [
            `0 0 20px ${node.glow}80`,
            `0 0 40px ${node.glow}`,
            `0 0 20px ${node.glow}80`,
          ],
          scale: [1, 1.05, 1],
        } : {
          boxShadow: '0 0 0px transparent',
          scale: 1,
        }}
        transition={{ duration: 0.8, repeat: isActive ? Infinity : 0 }}
        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${node.color} flex items-center justify-center shadow-lg relative overflow-hidden`}
      >
        {/* Shimmer */}
        {isActive && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
          />
        )}
        {Icon ? <Icon size={24} className="text-white relative z-10" /> : (
          <span className="text-xl relative z-10">{node.icon}</span>
        )}
      </motion.div>

      <div className="mt-3 text-center">
        <div className={`text-sm font-bold transition-colors duration-300 ${isActive ? 'text-white' : 'text-slate-400'}`}>
          {node.label}
        </div>
        {node.sublabel && (
          <div className={`text-xs mt-0.5 transition-colors duration-300 ${isActive ? 'text-cyan-300' : 'text-slate-600'}`}>
            {node.sublabel}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function AnimatedArrow({ isActive }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <motion.div
        animate={isActive ? { opacity: [0.3, 1, 0.3], scaleY: [0.8, 1, 0.8] } : { opacity: 0.2 }}
        transition={{ duration: 0.8, repeat: isActive ? Infinity : 0 }}
        className="w-px h-8 bg-gradient-to-b from-blue-500 to-cyan-400"
      />
      <motion.div
        animate={isActive ? { opacity: [0.5, 1, 0.5], y: [0, 3, 0] } : { opacity: 0.2 }}
        transition={{ duration: 0.8, repeat: isActive ? Infinity : 0 }}
      >
        <ArrowDown size={14} className={isActive ? 'text-cyan-400' : 'text-slate-700'} />
      </motion.div>
    </div>
  );
}

export default function PipelineSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [moduleActive, setModuleActive] = useState(-1);
  const [outputActive, setOutputActive] = useState(false);

  const TOTAL_STEPS = PIPELINE_NODES.length + 1 + 1; // nodes + modules + output

  useEffect(() => {
    const step = activeStep;
    let timeout;

    if (step < PIPELINE_NODES.length) {
      timeout = setTimeout(() => setActiveStep(step + 1), PIPELINE_NODES[step]?.duration || 1000);
    } else if (step === PIPELINE_NODES.length) {
      // Animate modules one by one
      setModuleActive(0);
      timeout = setTimeout(() => setModuleActive(1), 400);
      const t2 = setTimeout(() => setModuleActive(2), 800);
      const t3 = setTimeout(() => {
        setModuleActive(-1);
        setActiveStep(step + 1);
      }, 1800);
      return () => { clearTimeout(t2); clearTimeout(t3); };
    } else if (step === PIPELINE_NODES.length + 1) {
      setOutputActive(true);
      timeout = setTimeout(() => {
        setOutputActive(false);
        setActiveStep(0);
        setModuleActive(-1);
      }, 2000);
    }

    return () => clearTimeout(timeout);
  }, [activeStep]);

  return (
    <section id="pipeline" className="relative py-32 overflow-hidden" style={{ zIndex: 1 }}>
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-500/20 bg-teal-500/10 text-teal-300 text-xs font-medium mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
            AI Processing Pipeline
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6"
          >
            From Voice to<br />
            <span className="gradient-text">Action in Milliseconds</span>
          </motion.h2>
        </div>

        {/* Pipeline Visual */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass rounded-3xl p-8 sm:p-12 border border-blue-500/10"
        >
          <div className="flex flex-col items-center gap-0">
            {/* Main pipeline nodes */}
            {PIPELINE_NODES.map((node, i) => (
              <div key={node.id} className="flex flex-col items-center">
                <PipelineNode node={node} isActive={i === activeStep - 1 || (activeStep > i && i === PIPELINE_NODES.length - 1 && activeStep === PIPELINE_NODES.length)} index={i} />
                <AnimatedArrow isActive={i < activeStep - 1 || (activeStep === PIPELINE_NODES.length && i === PIPELINE_NODES.length - 1)} />
              </div>
            ))}

            {/* Module selection branch */}
            <div className="flex flex-col items-center">
              <div className="flex items-end gap-4 sm:gap-8">
                {MODULE_NODES.map((mod, mi) => (
                  <motion.div
                    key={mod.label}
                    animate={moduleActive === mi ? {
                      boxShadow: [`0 0 20px ${mod.glow}80`, `0 0 40px ${mod.glow}`, `0 0 20px ${mod.glow}80`],
                      scale: [1, 1.08, 1],
                    } : { boxShadow: '0 0 0px transparent', scale: 1 }}
                    transition={{ duration: 0.6, repeat: moduleActive === mi ? Infinity : 0 }}
                    className={`flex flex-col items-center gap-2 p-3 sm:p-4 rounded-2xl bg-gradient-to-br ${mod.color} transition-all duration-300 ${moduleActive >= 0 && moduleActive !== mi ? 'opacity-40' : ''}`}
                  >
                    <span className="text-2xl">{mod.icon}</span>
                    <span className="text-white text-xs font-bold text-center leading-tight">{mod.label}</span>
                  </motion.div>
                ))}
              </div>
              <AnimatedArrow isActive={outputActive} />
            </div>

            {/* Output node */}
            <PipelineNode node={OUTPUT_NODE} isActive={outputActive} index={PIPELINE_NODES.length + 1} />
          </div>

          {/* Step indicator */}
          <div className="mt-8 flex items-center justify-center gap-2">
            {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
              <div
                key={i}
                className={`rounded-full transition-all duration-300 ${
                  activeStep >= i + 1
                    ? 'w-6 h-1.5 bg-gradient-to-r from-blue-500 to-cyan-400'
                    : 'w-1.5 h-1.5 bg-white/15'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
