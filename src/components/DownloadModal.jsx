import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, X, Mail } from 'lucide-react';

const CONTACT_EMAILS = [
  { name: 'Ghani Abdul Rehman Khan', email: 'ghanikhan1014@gmail.com' },
  { name: 'Mahnoor Kalsoom', email: 'mahnoorkalsoom512@gmail.com' },
  { name: 'Sardar Hasnain Hamid', email: 'hasnainsardar869@gmail.com' },
];

export default function DownloadModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', bounce: 0.35, duration: 0.4 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md p-8 overflow-hidden text-center rounded-3xl border border-blue-500/30 bg-slate-900/95 shadow-2xl shadow-blue-950/60"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 pointer-events-none z-0" />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-20 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="relative z-10">
              <div className="mx-auto w-16 h-16 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center mb-6 text-blue-400">
                <ShieldAlert size={32} />
              </div>

              <h3 id="download-modal-title" className="text-2xl font-bold text-white mb-3">
                Protected Repository
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm mb-5">
                This APK is securely stored in a private GitHub repository. To download and install it, you must be an authorized user. Please contact the team for access.
              </p>

              <div className="mb-6 rounded-2xl bg-slate-950/60 border border-white/10 p-3 text-left space-y-1.5">
                {CONTACT_EMAILS.map((contact) => (
                  <a
                    key={contact.email}
                    href={`mailto:${contact.email}?subject=Aural%20Sight%20APK%20Access%20Request`}
                    className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-xs text-slate-300 hover:text-cyan-300 hover:bg-white/5 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2 min-w-0 truncate">
                      <Mail size={12} className="text-cyan-400 flex-shrink-0" />
                      <span className="truncate">{contact.email}</span>
                    </span>
                    <span className="text-[11px] text-slate-500 flex-shrink-0 hidden sm:inline">
                      {contact.name.split(' ')[0]}
                    </span>
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="btn-primary w-full py-3 rounded-xl text-white font-semibold flex items-center justify-center gap-2"
              >
                <span>Understood</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
