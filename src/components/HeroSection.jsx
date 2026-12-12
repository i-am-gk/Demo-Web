import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Play, Download, ChevronDown, Mic } from 'lucide-react';
import logoUrl from '../assets/appcircle.png';

import homeScreenImg from '../assets/HomeScreen.jpeg';
import objDet1Img from '../assets/Object detection sample 1.jpeg';
import objDet2Img from '../assets/Object detection sample 2.jpeg';
import objDet3Img from '../assets/Object detection sample 3.jpeg';
import objDet4Img from '../assets/Object detection sample 4.jpeg';
import ocr1Img from '../assets/OCR sample 1.jpeg';
import ocr2Img from '../assets/OCR sample 2.jpeg';
import gesture1Img from '../assets/Gesture1.jpeg';
import gesture2Img from '../assets/Gesture2.jpeg';
import gesture3Img from '../assets/Gesture3.jpeg';
import gesture4Img from '../assets/Gesture4.jpeg';
import settingsImg from '../assets/Settings.jpeg';

const PHONE_SCREENS = [
  { label: 'Home', image: homeScreenImg },
  { label: 'Object Detection 1', image: objDet1Img },
  { label: 'Object Detection 2', image: objDet2Img },
  { label: 'Object Detection 3', image: objDet3Img },
  { label: 'Object Detection 4', image: objDet4Img },
  { label: 'OCR 1', image: ocr1Img },
  { label: 'OCR 2', image: ocr2Img },
  { label: 'Gesture 1', image: gesture1Img },
  { label: 'Gesture 2', image: gesture2Img },
  { label: 'Gesture 3', image: gesture3Img },
  { label: 'Gesture 4', image: gesture4Img },
  { label: 'Settings', image: settingsImg },
];

const VOICE_SEQUENCE = [
  'Hey Alexa...', 2000,
  'Listening...', 1500,
  'Understanding...', 1500,
  'Object Detected', 1000,
  'Bottle — Distance 1.3m', 2000,
  'Reading Complete', 1000,
  'Ready for next command', 2000,
];

const WAVEFORM_BARS = 24;

function WaveformBar({ index }) {
  const delay = ((index * 0.07) % 1.4).toFixed(2);
  return (
    <div
      className="w-1 rounded-full bg-gradient-to-t from-blue-500 to-cyan-400"
      style={{
        height: '32px',
        animation: `waveform-bar 1.4s ease-in-out ${delay}s infinite`,
        willChange: 'transform, opacity',
      }}
    />
  );
}

export default function HeroSection() {
  const [activeScreen, setActiveScreen] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveScreen((prev) => (prev + 1) % PHONE_SCREENS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentScreen = PHONE_SCREENS[activeScreen];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 pb-20 sm:pb-24 overflow-hidden"
      style={{ zIndex: 1 }}
    >
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT */}
          <div className="flex flex-col gap-6">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs font-medium"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              PRESENTING AURAL SIGHT - LET YOUR EARS GUIDE YOUR EYES
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            >
              <h1 className="flex items-center flex-wrap gap-3 sm:gap-4 text-6xl sm:text-7xl lg:text-[5.5rem] font-black leading-tight tracking-tighter pb-4">
                <motion.div
                  initial={{ scale: 0, rotate: -30, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{ duration: 1.2, delay: 0.5, type: "spring", bounce: 0.5 }}
                >
                  <motion.div
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                    className="w-[4rem] h-[4rem] sm:w-[5rem] sm:h-[5rem] lg:w-[6rem] lg:h-[6rem] rounded-full overflow-hidden flex-shrink-0 bg-white shadow-2xl shadow-cyan-500/40 ring-4 ring-white/10"
                  >
                    <img src={logoUrl} alt="Aural Sight Logo" className="w-full h-full object-cover" />
                  </motion.div>
                </motion.div>
                <span className="gradient-text-hero">Aural Sight</span>
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-xl sm:text-2xl text-slate-300 font-medium"
            >
              <TypeAnimation
                sequence={[
                  'Let Your Ears Guide Your Eyes',
                  3000,
                  'AI-Powered Accessibility',
                  2000,
                  '100% Offline Intelligence',
                  2000,
                  'Let Your Ears Guide Your Eyes',
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl"
            >
              Aural Sight is an AI-powered mobile assistant designed to empower visually impaired
              individuals through <span className="text-cyan-400 font-medium">offline object detection</span>,{' '}
              <span className="text-blue-400 font-medium">OCR</span>,{' '}
              <span className="text-teal-400 font-medium">gesture recognition</span>, and{' '}
              <span className="text-indigo-400 font-medium">intelligent voice interaction</span>.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-wrap gap-3"
            >
              <a
                href="#demo"
                id="watch-demo-btn"
                className="btn-primary text-white font-semibold px-6 py-3.5 rounded-full flex items-center gap-2.5 relative z-10"
              >
                <span className="relative z-10 flex items-center gap-2.5">
                  <Play size={16} fill="white" />
                  Watch Demo
                </span>
              </a>
              <button
                type="button"
                id="download-apk-btn"
                onClick={() => window.dispatchEvent(new Event('openDownloadModal'))}
                className="btn-primary text-white font-semibold px-6 py-3.5 rounded-full flex items-center gap-2.5 relative z-10"
              >
                <span className="relative z-10 flex items-center gap-2.5">
                  <Download size={16} />
                  Download APK
                </span>
              </button>
              <a
                href="#problem"
                id="learn-more-btn"
                className="btn-outline text-white font-semibold px-6 py-3.5 rounded-full flex items-center gap-2"
              >
                Learn More
                <ChevronDown size={16} />
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="flex flex-wrap gap-6 pt-2"
            >
              {[
                { value: '100%', label: 'Offline' },
                { value: '6+', label: 'AI Modules' },
                { value: '43M+', label: 'Users Targeted' },
              ].map((s) => (
                <div key={s.label} className="flex flex-col">
                  <span className="text-2xl font-black gradient-text">{s.value}</span>
                  <span className="text-slate-500 text-xs">{s.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — Phone mockup */}
          <div className="flex flex-col items-center gap-8">
            {/* Phone */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
              style={{ animation: 'float 6s ease-in-out infinite' }}
            >
              {/* Phone body */}
              <div
                className="relative mx-auto"
                style={{ width: 220, height: 440 }}
              >
                {/* Glow behind phone */}
                <div className="absolute inset-0 rounded-[3rem] blur-2xl bg-gradient-to-br from-blue-600/30 to-cyan-500/20 scale-110" />

                {/* Phone frame */}
                <div className="relative w-full h-full rounded-[2.5rem] bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 shadow-2xl overflow-hidden">
                  {/* Side button */}
                  <div className="absolute -right-1 top-24 w-1 h-12 bg-slate-700 rounded-r-md" />
                  <div className="absolute -left-1 top-20 w-1 h-8 bg-slate-700 rounded-l-md" />
                  <div className="absolute -left-1 top-32 w-1 h-8 bg-slate-700 rounded-l-md" />

                  {/* Screen */}
                  <div className="absolute inset-2 rounded-[2rem] overflow-hidden bg-slate-950">
                    {/* Notch */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-5 bg-slate-900 rounded-b-2xl z-10 flex items-center justify-center gap-1">
                      <div className="w-1 h-1 rounded-full bg-slate-700" />
                      <div className="w-2 h-2 rounded-full bg-slate-700" />
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentScreen.label}
                        initial={{ opacity: 0, scale: 0.95, filter: 'blur(8px)' }}
                        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, scale: 1.02, filter: 'blur(8px)' }}
                        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                        className="absolute inset-0 bg-black flex items-center justify-center"
                      >
                        <img src={currentScreen.image} alt={currentScreen.label} className="w-full h-full object-cover rounded-[2rem]" />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Screen indicator dots */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {PHONE_SCREENS.map((screen, i) => (
                    <button
                      key={screen.label}
                      type="button"
                      aria-label={`Show ${screen.label} screen`}
                      onClick={() => setActiveScreen(i)}
                      className={`transition-all duration-300 rounded-full cursor-pointer ${i === activeScreen
                        ? 'w-5 h-1.5 bg-cyan-400'
                        : 'w-1.5 h-1.5 bg-white/20 hover:bg-white/40'
                        }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Voice Assistant */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="glass rounded-2xl p-4 w-full max-w-xs border border-blue-500/20"
            >
              <div className="flex items-center gap-3 mb-3">
                {/* Mic */}
                <div
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center flex-shrink-0"
                  style={{ animation: 'mic-pulse 2s ease-in-out infinite' }}
                >
                  <Mic size={16} className="text-white" />
                </div>
                {/* Typing text */}
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-slate-400 mb-0.5">Voice Assistant</div>
                  <div className="text-sm text-white font-medium truncate">
                    <TypeAnimation
                      sequence={VOICE_SEQUENCE}
                      wrapper="span"
                      speed={60}
                      repeat={Infinity}
                    />
                  </div>
                </div>
              </div>
              {/* Waveform */}
              <div className="flex items-end justify-center gap-0.5 h-8">
                {Array.from({ length: WAVEFORM_BARS }).map((_, i) => (
                  <WaveformBar key={i} index={i} />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-slate-500 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={16} className="text-slate-500" />
        </motion.div>
      </motion.div>
    </section>
  );
}
