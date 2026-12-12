import { motion } from 'framer-motion';
import { Download, Shield, Wifi, Smartphone, CheckCircle } from 'lucide-react';

const FEATURES = [
  { icon: Wifi, label: '100% Offline', desc: 'No internet required' },
  { icon: Shield, label: 'Privacy First', desc: 'No data leaves your device' },
  { icon: Smartphone, label: 'Android Ready', desc: 'API 24+ compatible' },
  { icon: CheckCircle, label: 'Free Forever', desc: 'No subscriptions' },
];

export default function DownloadSection() {
  return (
    <section id="download" className="relative py-32 overflow-hidden" style={{ zIndex: 1 }}>
      {/* Full-width gradient bg */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/60 via-slate-950 to-cyan-950/40 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center relative">
        {/* Header */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-500/20 bg-green-500/10 text-green-300 text-xs font-medium mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          Download Now — Free
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight mb-6"
        >
          Start Your<br />
          <span className="gradient-text-hero">Journey Today</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-400 text-lg max-w-xl mx-auto mb-12"
        >
          Download Aural Sight APK directly — no Play Store, no fees, no internet needed after installation.
        </motion.p>

        {/* Main Download Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
          className="inline-block mb-16"
        >
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              window.dispatchEvent(new Event('openDownloadModal'));
            }}
            id="main-download-btn"
            className="relative group inline-flex items-center gap-3 px-10 py-5 rounded-full text-white font-black text-xl overflow-hidden cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 50%, #14B8A6 100%)',
              backgroundSize: '200% auto',
            }}
          >
            {/* Animated gradient sweep */}
            <motion.span
              animate={{ backgroundPosition: ['0% center', '200% center', '0% center'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 50%, #14B8A6 100%)',
                backgroundSize: '200% auto',
              }}
            />

            {/* Shimmer */}
            <motion.span
              initial={{ x: '-100%' }}
              animate={{ x: '200%' }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear', repeatDelay: 1 }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12 pointer-events-none"
            />

            {/* Glow ring */}
            <span
              className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{ boxShadow: '0 0 60px rgba(6,182,212,0.8), 0 0 120px rgba(37,99,235,0.4)' }}
            />

            <span className="relative z-10 flex items-center gap-3">
              <Download size={24} className="group-hover:animate-bounce" />
              Download APK
            </span>
          </button>

          {/* Glow below button */}
          <div className="mt-4 flex justify-center">
            <div className="text-slate-500 text-sm">
              Android 7.0+ · ~45 MB · Version 1.0
            </div>
          </div>
        </motion.div>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="glass-card rounded-2xl p-4 flex flex-col items-center gap-2 text-center"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600/20 to-cyan-500/20 border border-blue-500/20 flex items-center justify-center">
                  <Icon size={18} className="text-cyan-400" />
                </div>
                <div className="text-white font-bold text-sm">{f.label}</div>
                <div className="text-slate-500 text-xs">{f.desc}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* QR code placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 inline-flex flex-col items-center gap-3"
        >
          <div className="w-24 h-24 rounded-2xl glass border border-white/10 flex items-center justify-center text-slate-600">
            <div className="grid grid-cols-3 gap-1">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className={`w-5 h-5 rounded-sm ${i % 2 === 0 ? 'bg-slate-400' : 'bg-slate-700'}`} />
              ))}
            </div>
          </div>
          <span className="text-slate-600 text-xs">Scan to download</span>
        </motion.div>
      </div>
    </section>
  );
}
