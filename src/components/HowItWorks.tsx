import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { CurvedArrow, LoopyLine } from './Doodles';

const steps = [
  {
    number: '01',
    title: 'Create Your Home',
    description: 'Set up your home profile in the app with just a name and address.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Generate Your QR',
    description: 'Instantly generate a unique QR code linked to your home.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Place at Your Door',
    description: 'Print and stick the QR code near your entrance.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="18" rx="2" />
        <line x1="12" y1="3" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Get Notified',
    description: 'Visitors scan and you get notified instantly on your phone.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="how-it-works" ref={ref} className="relative py-28 px-8 overflow-hidden">
      {/* Doodles */}
      <CurvedArrow className="absolute top-16 right-[7%] opacity-50 rotate-12" />
      <LoopyLine className="absolute bottom-16 left-[5%] opacity-30" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-sm text-text-muted uppercase tracking-widest mb-4">How It Works</p>
          <h2 className="heading-font text-4xl sm:text-5xl lg:text-6xl mb-5">
            Setup in <span className="gradient-text">Under a Minute</span>
          </h2>
          <p className="text-text-secondary max-w-lg mx-auto text-lg">
            Four simple steps to your smart doorbell.
          </p>
        </motion.div>

        {/* Horizontal steps with connecting line */}
        <div className="relative">
          {/* Connecting line - hidden on mobile */}
          <div className="hidden md:block absolute top-16 left-[12%] right-[12%] h-px">
            <div className="w-full h-full bg-border" />
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
              className="absolute inset-0 bg-gradient-to-r from-primary to-primary-end origin-left"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.2 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step circle */}
                <div className="relative z-10 mb-6">
                  <div className="w-32 h-32 rounded-2xl bg-surface border border-border flex flex-col items-center justify-center gap-2 group hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1">
                    <div className="text-primary">{step.icon}</div>
                  </div>
                </div>

                {/* Step number */}
                <span className="text-xs font-bold gradient-text mb-2">{step.number}</span>

                {/* Content */}
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed max-w-[220px]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
