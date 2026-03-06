import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkle, ZigZag } from './Doodles';

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="cta" ref={ref} className="py-28 px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-surface to-primary-end/10 border border-border p-14 sm:p-20 text-center"
        >
          {/* Background glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-primary/10 to-transparent blur-[100px] rounded-full" />
          </div>

          {/* Doodle sparkles */}
          <Sparkle className="absolute top-8 left-8 opacity-60" size={20} delay={0.2} />
          <Sparkle className="absolute bottom-10 right-10 opacity-50" size={26} delay={0.5} />
          <ZigZag className="absolute top-12 right-16 opacity-40" />

          <div className="relative z-10">
            <h2 className="heading-font text-4xl sm:text-6xl lg:text-7xl mb-6">
              Upgrade Your <span className="gradient-text">Doorbell.</span>
            </h2>
            <p className="text-lg sm:text-xl text-text-secondary max-w-md mx-auto mb-10">
              Turn a simple QR code into a smart notification system.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#"
                className="px-9 py-4 text-sm font-semibold rounded-full bg-gradient-to-r from-primary to-primary-end text-white hover:shadow-xl hover:shadow-primary/30 hover:scale-105 transition-all duration-300"
              >
                Download App
              </a>
              <a
                href="#"
                className="px-9 py-4 text-sm font-semibold rounded-full border border-border text-text-secondary hover:text-text-primary hover:border-text-muted hover:bg-white/5 transition-all duration-300"
              >
                Join Beta
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
