import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkle, ZigZag, DotCluster } from './Doodles';

const problems = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
        <line x1="12" y1="2" x2="12" y2="12" />
      </svg>
    ),
    title: 'Missed Visitors',
    description: 'You never know someone came. Important deliveries, guests, and opportunities — all lost.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    title: 'Hardware Hassle',
    description: 'Wiring, drilling, expensive devices. Traditional doorbells cost too much and do too little.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
    title: 'No Visitor Logs',
    description: "You can't track who came or when. Zero visibility into your front door activity.",
  },
];

export default function Problem() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="relative py-28 px-8 overflow-hidden">
      {/* Doodles */}
      <Sparkle className="absolute top-16 right-[10%] opacity-60" size={28} delay={0.3} />
      <ZigZag className="absolute bottom-20 left-[6%] opacity-50" />
      <DotCluster className="absolute top-1/2 right-[4%] opacity-40" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm text-text-muted uppercase tracking-widest mb-4">The Problem</p>
          <h2 className="heading-font text-4xl sm:text-5xl lg:text-6xl mb-5">
            Traditional Doorbells Are{' '}
            <span className="gradient-text">Broken</span>
          </h2>
          <p className="text-text-secondary max-w-lg mx-auto text-lg">
            Outdated hardware that costs too much and does too little.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((problem, i) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative overflow-hidden rounded-2xl bg-surface border border-border hover:border-danger/30 transition-all duration-500 hover:-translate-y-1"
            >
              {/* Top gradient bar */}
              <div className="h-1 w-full bg-gradient-to-r from-danger/50 to-danger/10" />
              <div className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-danger/10 text-danger flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {problem.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{problem.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{problem.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
