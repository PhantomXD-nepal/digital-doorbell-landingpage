import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const logos = [
  'Early Adopters',
  'Smart Homes',
  'Beta Testers',
  'Tech Forward',
  'Modern Living',
];

export default function SocialProof() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section ref={ref} className="py-16 border-y border-border">
      <div className="max-w-6xl mx-auto px-8">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center text-sm text-text-muted mb-10"
        >
          Trusted by modern homes and smart living enthusiasts.
        </motion.p>

        <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
          {logos.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-text-muted/40 text-base font-semibold tracking-widest uppercase select-none"
            >
              {name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
