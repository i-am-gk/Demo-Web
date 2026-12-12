import { motion } from 'framer-motion';
import { GitBranch, Mail, ExternalLink } from 'lucide-react';
import logoUrl from '../assets/appcircle.png';

const FOOTER_LINKS = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Demo', href: '#demo' },
      { label: 'Download APK', href: '#download' },
      { label: 'Pipeline', href: '#pipeline' },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'Problem', href: '#problem' },
      { label: 'Solution', href: '#solution' },
      { label: 'Why Us', href: '#why' },
      { label: 'Future Scope', href: '#future' },
    ],
  },
  {
    title: 'Team',
    links: [
      { label: 'Meet the Team', href: '#team' },
      { label: 'COMSATS University', href: 'https://comsats.edu.pk', external: true },
      { label: 'Software Engineering', href: '#team' },
      { label: 'Contact Us', href: '#contact' },
    ],
  },
];

const TEAM_CONTACTS = [
  {
    name: 'Ghani Abdul Rehman Khan',
    email: 'ghanikhan1014@gmail.com',
    accent: '#3b82f6',
  },
  {
    name: 'Mahnoor Kalsoom',
    email: 'mahnoorkalsoom512@gmail.com',
    accent: '#14b8a6',
  },
  {
    name: 'Sardar Hasnain Hamid',
    email: 'hasnainsardar869@gmail.com',
    accent: '#06b6d4',
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ zIndex: 1 }}>
      {/* Gradient top border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      {/* Top gradient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-gradient-to-b from-blue-600/10 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Top section */}
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-white shadow-lg shadow-blue-500/30">
                <img src={logoUrl} alt="Aural Sight Logo" className="w-full h-full object-cover" />
              </div>
              <span className="font-black text-xl tracking-tight">
                <span className="text-white">Aural</span>
                <span className="gradient-text"> Sight</span>
              </span>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
              AI-powered mobile assistant for visually impaired individuals. Built with ❤️ at COMSATS University Islamabad.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-xl glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/30 transition-all duration-200"
              >
                <GitBranch size={16} />
              </a>
              <a
                href="mailto:ghanikhan1014@gmail.com,mahnoorkalsoom512@gmail.com,hasnainsardar869@gmail.com"
                aria-label="Email Aural Sight team"
                className="w-9 h-9 rounded-xl glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-200"
              >
                <Mail size={16} />
              </a>
              <a
                href="https://comsats.edu.pk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="COMSATS University website"
                className="w-9 h-9 rounded-xl glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500/30 transition-all duration-200"
              >
                <ExternalLink size={16} />
              </a>
            </div>
          </motion.div>

          {/* Links */}
          {FOOTER_LINKS.map((section, i) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">{section.title}</h4>
              <ul className="flex flex-col gap-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      onClick={(e) => {
                        if (link.label === 'Download APK') {
                          e.preventDefault();
                          window.dispatchEvent(new Event('openDownloadModal'));
                        }
                      }}
                      className="text-slate-500 hover:text-white text-sm flex items-center gap-1 transition-colors duration-200 group"
                    >
                      {link.label}
                      {link.external && (
                        <ExternalLink size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Contact Us */}
        <div id="contact" className="mb-12">
          <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">Contact Us</h4>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TEAM_CONTACTS.map((member) => (
              <a
                key={member.email}
                href={`mailto:${member.email}`}
                className="glass rounded-2xl p-4 border border-white/10 hover:border-cyan-500/35 flex items-center gap-3.5 transition-all duration-200 group min-w-0"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: `${member.accent}1a`,
                    border: `1px solid ${member.accent}40`,
                    color: member.accent,
                  }}
                >
                  <Mail size={16} />
                </div>
                <div className="min-w-0">
                  <div className="text-white text-sm font-semibold truncate group-hover:text-cyan-300 transition-colors">
                    {member.name}
                  </div>
                  <div className="text-slate-400 text-xs truncate">{member.email}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600"
        >
          <div className="flex flex-col sm:flex-row items-center gap-2 text-center">
            <span>© 2026 Aural Sight.</span>
            <span className="hidden sm:inline">·</span>
            <span>Built by SE Students at</span>
            <a
              href="https://comsats.edu.pk"
              className="text-blue-400 hover:text-cyan-400 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              COMSATS University Islamabad, Abbottabad Campus
            </a>
          </div>

          <div className="flex items-center gap-2 text-slate-600">
            <span className="text-xs">Final Year Project</span>
            <span className="w-1 h-1 rounded-full bg-slate-700" />
            <span className="text-xs">Software Engineering</span>
            <span className="w-1 h-1 rounded-full bg-slate-700" />
            <span className="text-xs gradient-text font-semibold">2026</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
