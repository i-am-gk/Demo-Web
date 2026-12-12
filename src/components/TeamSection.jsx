import { motion } from 'framer-motion';
import { Link2, GitBranch, Mail, Award, GraduationCap, BookOpen, Layers } from 'lucide-react';

// ─── Faculty Data ──────────────────────────────────────────────────────────────
const FACULTY = [
  {
    name: 'Dr. Rabnawaz Jadoon',
    role: 'Project Supervisor',
    dept: 'Department of Computer Science',
    university: 'COMSATS University Islamabad Abbottabad Campus',
    avatar: 'https://ui-avatars.com/api/?name=Rabnawaz+Jadoon&background=0c1628&color=f59e0b&size=200&bold=true&font-size=0.33',
    linkedin: '#',
    github: '#',
    isPrimary: true,
    badge: 'Primary Supervisor',
    accentFrom: '#f59e0b',
    accentTo: '#d97706',
    borderColor: 'rgba(245,158,11,0.35)',
    glowColor: 'rgba(245,158,11,0.18)',
  },
  {
    name: 'Dr. Ahmed Saeed Khattak',
    role: 'Co-Supervisor',
    dept: 'Department of Computer Science',
    university: 'COMSATS University Islamabad Abbottabad Campus',
    avatar: 'https://ui-avatars.com/api/?name=Ahmed+Khattak&background=0c1a2e&color=38bdf8&size=200&bold=true&font-size=0.33',
    linkedin: '#',
    github: '#',
    isPrimary: false,
    badge: 'Co-Supervisor',
    accentFrom: '#38bdf8',
    accentTo: '#0ea5e9',
    borderColor: 'rgba(56,189,248,0.35)',
    glowColor: 'rgba(56,189,248,0.15)',
  },
];

// ─── Student Data ───────────────────────────────────────────────────────────────
const STUDENTS = [
  {
    name: 'Ghani Abdul Rehman Khan',
    role: 'Lead Developer',
    dept: 'Object Detection & Core AI Pipeline',
    email: 'ghanikhan1014@gmail.com',
    avatar: 'https://ui-avatars.com/api/?name=Ghani+Khan&background=0F172A&color=2563EB&size=200&bold=true&font-size=0.33',
    linkedin: '#',
    github: '#',
    accentFrom: '#2563eb',
    accentTo: '#3b82f6',
    borderColor: 'rgba(37,99,235,0.35)',
    glowColor: 'rgba(37,99,235,0.18)',
    contributions: [
      {
        title: 'Object Detection Module',
        desc: 'Engineered and integrated the real-time object detection module using TensorFlow Lite and SSD MobileNet.',
      },
      {
        title: 'Dataset Collection & Curation',
        desc: 'Collected, organized, and annotated domain-specific datasets for model training and validation.',
      },
      {
        title: 'Model Training & Optimization',
        desc: 'Trained and fine-tuned deep learning models for reliable on-device inference.',
      },
      {
        title: 'Core Pipeline Implementation',
        desc: 'Architected and implemented the end-to-end execution pipeline connecting camera streams, inference engines, and audio feedback.',
      },
    ],
  },
  {
    name: 'Sardar Hasnain Hamid',
    role: 'Mobile Developer',
    dept: 'Gesture Recognition & Post-Processing',
    email: 'hasnainsardar869@gmail.com',
    avatar: 'https://ui-avatars.com/api/?name=Hasnain+Hamid&background=0F172A&color=06B6D4&size=200&bold=true&font-size=0.33',
    linkedin: '#',
    github: '#',
    accentFrom: '#06b6d4',
    accentTo: '#22d3ee',
    borderColor: 'rgba(6,182,212,0.35)',
    glowColor: 'rgba(6,182,212,0.18)',
    contributions: [
      {
        title: 'Gesture Recognition Module',
        desc: 'Designed and implemented the touch-free hand gesture recognition module powered by MediaPipe.',
      },
      {
        title: 'Dataset Collection',
        desc: 'Collected and prepared hand-landmark and gesture sample data for interaction mapping.',
      },
      {
        title: 'Post-Processing Pipeline',
        desc: 'Engineered the output post-processing pipeline to filter predictions, map confidence thresholds, and trigger responsive voice/UI actions.',
      },
    ],
  },
  {
    name: 'Mahnoor Kalsoom',
    role: 'ML Engineer',
    dept: 'OCR Module & Data Preprocessing',
    email: 'mahnoorkalsoom512@gmail.com',
    avatar: 'https://ui-avatars.com/api/?name=Mahnoor+Kalsoom&background=0F172A&color=14B8A6&size=200&bold=true&font-size=0.33',
    linkedin: '#',
    github: '#',
    accentFrom: '#14b8a6',
    accentTo: '#2dd4bf',
    borderColor: 'rgba(20,184,166,0.35)',
    glowColor: 'rgba(20,184,166,0.18)',
    contributions: [
      {
        title: 'Optical Character Recognition (OCR) Module',
        desc: 'Developed and integrated the text recognition system using Google ML Kit OCR for real-time printed text-to-speech conversion.',
      },
      {
        title: 'Dataset Collection & Preparation',
        desc: 'Gathered and structured datasets to support multi-modal feature development and evaluation.',
      },
      {
        title: 'Data Preprocessing Pipeline',
        desc: 'Built the input preprocessing pipeline, handling image normalization, resizing, and frame formatting prior to model inference.',
      },
    ],
  },
];

// ─── Faculty Card ───────────────────────────────────────────────────────────────
function FacultyCard({ person, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.35 } }}
      className="relative flex-1 min-w-0 rounded-3xl overflow-hidden group"
      style={{ maxWidth: 480 }}
    >
      {/* Animated gradient border via pseudo-wrapper */}
      <div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          padding: '1.5px',
          background: `linear-gradient(135deg, ${person.accentFrom}80, transparent 50%, ${person.accentTo}60)`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* Outer glow */}
      <motion.div
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          boxShadow: `0 0 60px ${person.glowColor}, 0 0 120px ${person.glowColor}`,
        }}
      />

      {/* Spotlight background */}
      <div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, ${person.glowColor} 0%, transparent 70%)`,
        }}
      />

      {/* Glass card body */}
      <div
        className="relative h-full flex flex-col items-center text-center p-8 rounded-3xl"
        style={{
          background: 'rgba(15, 23, 42, 0.72)',
          backdropFilter: 'blur(28px)',
          WebkitBackdropFilter: 'blur(28px)',
          border: `1px solid ${person.borderColor}`,
        }}
      >
        {/* Floating animation on badge */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: index * 0.5 }}
          className="mb-6"
        >
          {/* Badge */}
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-0"
            style={{
              background: `linear-gradient(135deg, ${person.accentFrom}25, ${person.accentTo}15)`,
              border: `1px solid ${person.accentFrom}50`,
              color: person.accentFrom,
            }}
          >
            <Award size={11} />
            {person.badge}
          </div>
        </motion.div>

        {/* Avatar with animated ring */}
        <div className="relative mb-6">
          {/* Pulsing ring */}
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.6, 0.2, 0.6] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 }}
            className="absolute inset-0 rounded-full"
            style={{ boxShadow: `0 0 0 8px ${person.accentFrom}30` }}
          />
          {/* Solid ring */}
          <div
            className="w-28 h-28 rounded-full overflow-hidden shadow-2xl"
            style={{
              border: `3px solid ${person.accentFrom}`,
              boxShadow: `0 0 0 3px ${person.accentFrom}60, 0 12px 40px ${person.glowColor}`,
            }}
          >
            <img
              src={person.avatar}
              alt={person.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Faculty icon badge */}
          <div
            className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center border-2 border-slate-900 shadow-lg"
            style={{ background: `linear-gradient(135deg, ${person.accentFrom}, ${person.accentTo})` }}
          >
            <GraduationCap size={14} className="text-white" />
          </div>
        </div>

        {/* Name & role */}
        <h3
          className="text-xl font-black mb-1 leading-tight"
          style={{ color: '#fff' }}
        >
          {person.name}
        </h3>
        <div
          className="text-sm font-bold mb-3"
          style={{
            background: `linear-gradient(90deg, ${person.accentFrom}, ${person.accentTo})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          {person.role}
        </div>
        <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1">
          <BookOpen size={11} />
          {person.dept}
        </div>
        <div className="text-slate-500 text-xs mb-6">{person.university}</div>

        {/* Divider */}
        <div
          className="w-16 h-px mb-5"
          style={{ background: `linear-gradient(90deg, transparent, ${person.accentFrom}60, transparent)` }}
        />

        {/* Social links */}
        <div className="flex gap-3 justify-center">
          <a
            href={person.linkedin}
            target={person.linkedin !== '#' ? '_blank' : undefined}
            rel={person.linkedin !== '#' ? 'noopener noreferrer' : undefined}
            onClick={(e) => {
              if (person.linkedin === '#') e.preventDefault();
            }}
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full transition-all duration-200"
            style={{
              background: `${person.accentFrom}15`,
              border: `1px solid ${person.accentFrom}30`,
              color: person.accentFrom,
            }}
            onMouseEnter={e => e.currentTarget.style.background = `${person.accentFrom}30`}
            onMouseLeave={e => e.currentTarget.style.background = `${person.accentFrom}15`}
          >
            <Link2 size={12} />
            LinkedIn
          </a>
          <a
            href={person.github}
            target={person.github !== '#' ? '_blank' : undefined}
            rel={person.github !== '#' ? 'noopener noreferrer' : undefined}
            onClick={(e) => {
              if (person.github === '#') e.preventDefault();
            }}
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:bg-white/10 hover:text-white transition-all duration-200"
          >
            <GitBranch size={12} />
            GitHub
          </a>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Student Card ───────────────────────────────────────────────────────────────
function StudentCard({ person, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.35 } }}
      className="relative flex-1 min-w-0 rounded-3xl overflow-hidden group w-full"
    >
      {/* Animated gradient border via pseudo-wrapper */}
      <div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          padding: '1.5px',
          background: `linear-gradient(135deg, ${person.accentFrom}80, transparent 50%, ${person.accentTo}60)`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* Outer glow */}
      <motion.div
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          boxShadow: `0 0 40px ${person.glowColor}, 0 0 80px ${person.glowColor}`,
        }}
      />

      {/* Spotlight background */}
      <div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, ${person.glowColor} 0%, transparent 70%)`,
        }}
      />

      {/* Glass card body */}
      <div
        className="relative h-full flex flex-col items-center text-center p-6 rounded-3xl"
        style={{
          background: 'rgba(15, 23, 42, 0.72)',
          backdropFilter: 'blur(28px)',
          WebkitBackdropFilter: 'blur(28px)',
          border: `1px solid ${person.borderColor}`,
        }}
      >
        {/* Floating animation on badge */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: index * 0.5 }}
          className="mb-5"
        >
          {/* Badge */}
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-0"
            style={{
              background: `linear-gradient(135deg, ${person.accentFrom}25, ${person.accentTo}15)`,
              border: `1px solid ${person.accentFrom}50`,
              color: person.accentFrom,
            }}
          >
            <Award size={11} />
            {person.role}
          </div>
        </motion.div>

        {/* Avatar with animated ring */}
        <div className="relative mb-5">
          {/* Pulsing ring */}
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.6, 0.2, 0.6] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 }}
            className="absolute inset-0 rounded-full"
            style={{ boxShadow: `0 0 0 6px ${person.accentFrom}30` }}
          />
          {/* Solid ring */}
          <div
            className="w-24 h-24 rounded-full overflow-hidden shadow-2xl mx-auto"
            style={{
              border: `3px solid ${person.accentFrom}`,
              boxShadow: `0 0 0 3px ${person.accentFrom}60, 0 8px 30px ${person.glowColor}`,
            }}
          >
            <img
              src={person.avatar}
              alt={person.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Name & dept */}
        <h3
          className="text-lg font-black mb-1 leading-tight"
          style={{ color: '#fff' }}
        >
          {person.name}
        </h3>
        <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-5 justify-center">
          <BookOpen size={11} />
          {person.dept}
        </div>

        {/* Divider */}
        <div
          className="w-12 h-px mb-4 mt-auto"
          style={{ background: `linear-gradient(90deg, transparent, ${person.accentFrom}60, transparent)` }}
        />

        {/* Links */}
        <div className="flex gap-2 justify-center">
          <a
            href={`mailto:${person.email}`}
            aria-label={`Email ${person.name}`}
            title={person.email}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
            style={{
              background: `${person.accentFrom}15`,
              border: `1px solid ${person.accentFrom}30`,
              color: person.accentFrom,
            }}
            onMouseEnter={e => e.currentTarget.style.background = `${person.accentFrom}30`}
            onMouseLeave={e => e.currentTarget.style.background = `${person.accentFrom}15`}
          >
            <Mail size={13} />
          </a>
          <a
            href={person.linkedin}
            aria-label={`${person.name} LinkedIn`}
            target={person.linkedin !== '#' ? '_blank' : undefined}
            rel={person.linkedin !== '#' ? 'noopener noreferrer' : undefined}
            onClick={(e) => {
              if (person.linkedin === '#') e.preventDefault();
            }}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
            style={{
              background: `${person.accentFrom}15`,
              border: `1px solid ${person.accentFrom}30`,
              color: person.accentFrom,
            }}
            onMouseEnter={e => e.currentTarget.style.background = `${person.accentFrom}30`}
            onMouseLeave={e => e.currentTarget.style.background = `${person.accentFrom}15`}
          >
            <Link2 size={13} />
          </a>
          <a
            href={person.github}
            aria-label={`${person.name} GitHub`}
            target={person.github !== '#' ? '_blank' : undefined}
            rel={person.github !== '#' ? 'noopener noreferrer' : undefined}
            onClick={(e) => {
              if (person.github === '#') e.preventDefault();
            }}
            className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-white/10 hover:text-white transition-all duration-200"
          >
            <GitBranch size={13} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Contribution Card ───────────────────────────────────────────────────────────
function ContributionCard({ person, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, delay: index * 0.12, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      className="relative flex flex-col h-full rounded-3xl overflow-hidden"
    >
      {/* Gradient border */}
      <div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          padding: '1.5px',
          background: `linear-gradient(135deg, ${person.accentFrom}70, transparent 55%, ${person.accentTo}50)`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* Spotlight background */}
      <div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, ${person.glowColor} 0%, transparent 65%)`,
        }}
      />

      <div
        className="relative flex flex-col h-full p-6 rounded-3xl"
        style={{
          background: 'rgba(15, 23, 42, 0.72)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: `1px solid ${person.borderColor}`,
        }}
      >
        <div className="flex items-center justify-between gap-2 mb-4">
          <h3 className="text-base font-black text-white leading-snug">{person.name}</h3>
          <span
            className="px-2.5 py-0.5 rounded-full text-[11px] font-bold flex-shrink-0"
            style={{
              background: `${person.accentFrom}20`,
              border: `1px solid ${person.accentFrom}45`,
              color: person.accentFrom,
            }}
          >
            {person.role}
          </span>
        </div>

        <div
          className="h-px w-full mb-4"
          style={{ background: `linear-gradient(90deg, ${person.accentFrom}50, transparent)` }}
        />

        <ul className="space-y-3 flex-1">
          {person.contributions.map((item) => (
            <li key={item.title} className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed">
              <span
                className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                style={{
                  backgroundColor: person.accentFrom,
                  boxShadow: `0 0 8px ${person.accentFrom}`,
                }}
              />
              <span className="text-slate-400">
                <strong className="text-slate-100 font-semibold">{item.title}:</strong> {item.desc}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

// ─── Section Label ───────────────────────────────────────────────────────────────
function SectionLabel({ icon: Icon, label, color, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="flex items-center justify-center gap-3 mb-10"
    >
      <div className="h-px flex-1 max-w-16" style={{ background: `linear-gradient(90deg, transparent, ${color}40)` }} />
      <div
        className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest"
        style={{ border: `1px solid ${color}30`, background: `${color}10`, color }}
      >
        <Icon size={12} />
        {label}
      </div>
      <div className="h-px flex-1 max-w-16" style={{ background: `linear-gradient(90deg, ${color}40, transparent)` }} />
    </motion.div>
  );
}

// ─── Main Export ─────────────────────────────────────────────────────────────────
export default function TeamSection() {
  return (
    <section id="team" className="relative py-32 overflow-hidden" style={{ zIndex: 1 }}>
      <div className="max-w-6xl mx-auto px-6">

        {/* ── Section Header ── */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-300 text-xs font-medium mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Meet the Team
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-5"
          >
            The Minds Behind<br />
            <span className="gradient-text">Aural Sight</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            Built by Software Engineering students at COMSATS University Islamabad, guided by expert faculty mentors.
          </motion.p>
        </div>

        {/* ── Student Team ── */}
        <SectionLabel icon={GraduationCap} label="Student Development Team" color="#06B6D4" delay={0.05} />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          {STUDENTS.map((person, i) => (
            <StudentCard key={person.name} person={person} index={i} />
          ))}
        </div>

        {/* ── Key Contributions ── */}
        <SectionLabel icon={Layers} label="Key Contributions" color="#2563EB" delay={0.05} />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-20 items-stretch">
          {STUDENTS.map((person, i) => (
            <ContributionCard key={`${person.name}-contrib`} person={person} index={i} />
          ))}
        </div>

        {/* ── Faculty Mentors ── */}
        <SectionLabel icon={Award} label="Project Supervision" color="#f59e0b" delay={0.05} />

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          {FACULTY.map((person, i) => (
            <FacultyCard key={person.name} person={person} index={i} />
          ))}
        </div>

        {/* ── University footer note ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-14 text-center"
        >
          <div className="inline-flex items-center gap-2 text-slate-600 text-xs">
            <div className="w-1 h-1 rounded-full bg-slate-700" />
            Department of Computer Science · Software Engineering
            <div className="w-1 h-1 rounded-full bg-slate-700" />
            COMSATS University Islamabad, Abbottabad Campus
            <div className="w-1 h-1 rounded-full bg-slate-700" />
            Final Year Project 2026
          </div>
        </motion.div>
      </div>
    </section>
  );
}
