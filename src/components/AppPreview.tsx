import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const screens = [
  {
    title: 'Dashboard',
    description: 'Overview of all your homes and recent activity.',
    mockContent: (
      <div className="p-5 space-y-3">
        <div className="h-3 w-24 bg-white/10 rounded" />
        <div className="grid grid-cols-2 gap-2">
          <div className="h-20 rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="w-6 h-6 rounded-lg bg-primary/20 mb-2" />
            <div className="h-2 w-12 bg-white/10 rounded" />
          </div>
          <div className="h-20 rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="w-6 h-6 rounded-lg bg-success/20 mb-2" />
            <div className="h-2 w-14 bg-white/10 rounded" />
          </div>
        </div>
        <div className="h-24 rounded-xl bg-white/5 border border-white/10 p-3">
          <div className="h-2 w-16 bg-white/10 rounded mb-3" />
          <div className="space-y-2">
            <div className="h-2 w-full bg-white/8 rounded" />
            <div className="h-2 w-3/4 bg-white/5 rounded" />
            <div className="h-2 w-1/2 bg-white/5 rounded" />
          </div>
        </div>
      </div>
    ),
  },
  {
    title: 'QR Generator',
    description: 'Generate and customize your QR doorbell.',
    mockContent: (
      <div className="p-5 flex flex-col items-center gap-4">
        <div className="h-3 w-20 bg-white/10 rounded" />
        <div className="w-32 h-32 rounded-xl bg-white/10 border border-white/10 grid grid-cols-5 grid-rows-5 gap-0.5 p-3">
          {Array.from({ length: 25 }).map((_, i) => (
            <div
              key={i}
              className={`rounded-[2px] ${
                [0,1,2,4,5,6,10,12,14,15,16,18,19,20,21,22,24].includes(i) ? 'bg-white/25' : 'bg-transparent'
              }`}
            />
          ))}
        </div>
        <div className="h-9 w-full rounded-xl bg-gradient-to-r from-primary/20 to-primary-end/20 border border-primary/20" />
      </div>
    ),
  },
  {
    title: 'Scan Logs',
    description: 'See when and who scanned your doorbell.',
    mockContent: (
      <div className="p-5 space-y-3">
        <div className="h-3 w-20 bg-white/10 rounded" />
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10"
          >
            <div className="w-9 h-9 rounded-full bg-white/10 shrink-0" />
            <div className="flex-1 space-y-1.5">
              <div className="h-2 w-20 bg-white/10 rounded" />
              <div className="h-2 w-14 bg-white/5 rounded" />
            </div>
            <div className="h-2 w-10 bg-white/5 rounded" />
          </div>
        ))}
      </div>
    ),
  },
  {
    title: 'Notification',
    description: 'Instant alerts when someone rings.',
    mockContent: (
      <div className="p-5 flex flex-col items-center justify-center gap-5 h-full">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-primary-end/20 border border-primary/30 flex items-center justify-center">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="text-center space-y-2">
          <div className="h-3 w-28 bg-white/10 rounded mx-auto" />
          <div className="h-2 w-36 bg-white/5 rounded mx-auto" />
        </div>
        <div className="w-full space-y-2">
          <div className="h-9 w-full rounded-xl bg-gradient-to-r from-primary/20 to-primary-end/20 border border-primary/20" />
          <div className="h-9 w-full rounded-xl bg-white/5 border border-white/10" />
        </div>
      </div>
    ),
  },
];

export default function AppPreview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-28 px-8 bg-surface/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm text-text-muted uppercase tracking-widest mb-4">App Preview</p>
          <h2 className="heading-font text-4xl sm:text-5xl lg:text-6xl mb-5">
            Designed for <span className="gradient-text">Simplicity</span>
          </h2>
          <p className="text-text-secondary max-w-lg mx-auto text-lg">
            A clean, intuitive app that puts you in control.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {screens.map((screen, i) => (
            <motion.div
              key={screen.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group"
            >
              {/* Phone frame */}
              <div className="relative mx-auto w-full max-w-[240px]">
                <div className="rounded-[2rem] bg-surface border border-border overflow-hidden shadow-2xl shadow-black/30 group-hover:-translate-y-2 group-hover:shadow-primary/5 transition-all duration-500">
                  {/* Status bar */}
                  <div className="flex items-center justify-between px-6 pt-4 pb-2">
                    <span className="text-[10px] text-text-muted">9:41</span>
                    <div className="flex gap-1.5">
                      <div className="w-3.5 h-2 bg-text-muted/30 rounded-sm" />
                      <div className="w-2 h-2 bg-text-muted/30 rounded-full" />
                    </div>
                  </div>
                  {/* Screen content */}
                  <div className="min-h-[280px]">{screen.mockContent}</div>
                  {/* Bottom bar */}
                  <div className="flex justify-center py-3">
                    <div className="w-28 h-1 rounded-full bg-white/10" />
                  </div>
                </div>
              </div>
              {/* Label */}
              <div className="text-center mt-5">
                <h3 className="text-sm font-semibold">{screen.title}</h3>
                <p className="text-xs text-text-muted mt-1">{screen.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
