import { motion } from 'framer-motion';
import SplineScene from './SplineScene';

const floatingCards = [
  {
    title: 'Visitor Detected',
    subtitle: 'Front Door - Just now',
    position: 'top-[12%] right-[8%]',
    delay: 0.8,
    accent: 'from-primary to-primary-end',
    accentDot: 'bg-primary',
    glowColor: 'shadow-primary/20',
  },
  {
    title: 'Scan Log',
    subtitle: '3 visitors today',
    position: 'top-[55%] right-[5%]',
    delay: 1.1,
    accent: 'from-primary-end to-primary',
    accentDot: 'bg-primary-end',
    glowColor: 'shadow-primary-end/20',
  },
  {
    title: 'QR Active',
    subtitle: 'Home #1 - Online',
    position: 'bottom-[18%] left-[8%]',
    delay: 1.4,
    accent: 'from-success to-success',
    accentDot: 'bg-success',
    glowColor: 'shadow-success/15',
  },
  {
    title: 'Dashboard',
    subtitle: 'All systems normal',
    position: 'top-[20%] left-[5%]',
    delay: 1.0,
    accent: 'from-primary to-primary-end',
    accentDot: 'bg-primary',
    glowColor: 'shadow-primary/15',
  },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Spline 3D as full background */}
      <div className="absolute inset-0 z-0">
        <SplineScene
          scene="https://prod.spline.design/cegljTAl223LbfUT/scene.splinecode"
          className="w-full h-full"
        />
        {/* Overlay gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50" />
      </div>

      {/* Floating node cards with connections */}
      <div className="absolute inset-0 z-10 pointer-events-none hidden lg:block">
        {/* Connection lines SVG */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lineGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fd2601" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#f37e1c" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#fd2601" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="lineGrad2" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#fd2601" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#f37e1c" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#fd2601" stopOpacity="0.05" />
            </linearGradient>
            <filter id="lineGlow">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Connection lines between nodes - with glow */}
          <motion.line
            x1="10%" y1="25%" x2="50%" y2="50%"
            stroke="url(#lineGrad2)" strokeWidth="1.5" strokeDasharray="8 6"
            filter="url(#lineGlow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, delay: 1.5 }}
          />
          <motion.line
            x1="90%" y1="15%" x2="50%" y2="50%"
            stroke="url(#lineGrad1)" strokeWidth="1.5" strokeDasharray="8 6"
            filter="url(#lineGlow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, delay: 1.7 }}
          />
          <motion.line
            x1="92%" y1="58%" x2="50%" y2="50%"
            stroke="url(#lineGrad1)" strokeWidth="1.5" strokeDasharray="8 6"
            filter="url(#lineGlow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, delay: 1.9 }}
          />
          <motion.line
            x1="12%" y1="78%" x2="50%" y2="50%"
            stroke="url(#lineGrad2)" strokeWidth="1.5" strokeDasharray="8 6"
            filter="url(#lineGlow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, delay: 2.1 }}
          />
        </svg>

        {/* Floating node cards with depth */}
        {floatingCards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.3, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: card.delay, ease: [0.25, 0.1, 0.25, 1] }}
            className={`absolute ${card.position}`}
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4 + i * 0.8, repeat: Infinity, ease: 'easeInOut' }}
              className="relative group"
            >
              {/* Outer glow layer */}
              <div className={`absolute -inset-3 rounded-3xl bg-gradient-to-br ${card.accent} opacity-[0.07] blur-xl`} />

              {/* Mid glow layer */}
              <div className={`absolute -inset-1.5 rounded-2xl bg-gradient-to-br ${card.accent} opacity-[0.12] blur-md`} />

              {/* Card body */}
              <div className={`
                relative bg-surface/90 backdrop-blur-2xl rounded-2xl px-5 py-4
                border border-white/[0.08]
                shadow-[0_8px_32px_rgba(0,0,0,0.5),0_2px_8px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.05)]
              `}>
                {/* Top accent line */}
                <div className={`absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r ${card.accent} opacity-30 rounded-full`} />

                <div className="flex items-center gap-3.5">
                  {/* Status indicator with pulse ring */}
                  <div className="relative shrink-0">
                    <div className={`absolute inset-0 rounded-full ${card.accentDot} animate-ping opacity-30`} />
                    <div className={`relative w-3 h-3 rounded-full ${card.accentDot} shadow-lg`} />
                  </div>

                  <div>
                    <p className="text-[13px] font-semibold text-text-primary whitespace-nowrap tracking-tight">
                      {card.title}
                    </p>
                    <p className="text-[11px] text-text-muted whitespace-nowrap mt-0.5">
                      {card.subtitle}
                    </p>
                  </div>

                  {/* Chevron icon */}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted/40 ml-2 shrink-0">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Center content */}
      <div className="relative z-20 text-center max-w-4xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-surface/80 backdrop-blur-sm border border-border text-xs text-text-secondary mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
          Now in Beta
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="heading-font text-5xl sm:text-7xl lg:text-8xl leading-[0.95] mb-8"
        >
          Your Doorbell.{' '}
          <span className="gradient-text">Just a QR Code.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-lg sm:text-xl text-text-secondary max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Let visitors notify you instantly by scanning a QR code.
          No hardware. No installation. Just smart simplicity.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a
            href="#cta"
            className="px-8 py-3.5 text-sm font-semibold rounded-full bg-gradient-to-r from-primary to-primary-end text-white hover:shadow-lg hover:shadow-primary/30 hover:scale-105 transition-all duration-300"
          >
            Get the App
          </a>
          <a
            href="#how-it-works"
            className="px-8 py-3.5 text-sm font-semibold rounded-full border border-border text-text-secondary hover:text-text-primary hover:border-text-muted hover:bg-white/5 transition-all duration-300"
          >
            See How It Works
          </a>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-20" />
    </section>
  );
}
