import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { DoodleCircle, DotCluster } from './Doodles';

const points = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    ),
    title: 'No camera monitoring',
    description: 'We never record video or audio of any kind.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'No visitor tracking beyond scan logs',
    description: 'Minimal data, maximum peace of mind.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
        <line x1="2" y1="2" x2="22" y2="22" />
      </svg>
    ),
    title: 'No personal data required',
    description: 'Sign up with just an email. No ID verification needed.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 4 23 10 17 10" />
        <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
      </svg>
    ),
    title: 'QR can be regenerated anytime',
    description: 'Revoke and create new codes instantly if needed.',
  },
];

export default function Security() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="security" ref={ref} className="relative py-28 px-8 overflow-hidden">
      {/* Doodles */}
      <DoodleCircle className="absolute top-20 left-[5%] opacity-30" size={50} />
      <DotCluster className="absolute bottom-24 right-[6%] opacity-40" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm text-text-muted uppercase tracking-widest mb-4">Security</p>
          <h2 className="heading-font text-4xl sm:text-5xl lg:text-6xl mb-5">
            Private. Simple. <span className="gradient-text">Secure.</span>
          </h2>
          <p className="text-text-secondary max-w-lg mx-auto text-lg">
            Your privacy is our priority. No compromises.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {points.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="flex gap-5 p-7 rounded-2xl bg-surface border border-border hover:border-success/20 transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="w-12 h-12 shrink-0 rounded-2xl bg-success/10 text-success flex items-center justify-center">
                {point.icon}
              </div>
              <div>
                <h3 className="text-base font-semibold mb-2">{point.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {point.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
