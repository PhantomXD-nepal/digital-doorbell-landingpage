import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { SquiggleLine, Sparkle, DoodleCircle } from './Doodles';

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
      </svg>
    ),
    title: 'Instant QR Doorbell',
    description: 'Visitors scan a QR code and notify you instantly. No app needed for them.',
    span: 'col-span-1 md:col-span-2 md:row-span-1',
    visual: (
      <div className="mt-6 flex items-center gap-3">
        {/* Mini QR illustration */}
        <div className="w-20 h-20 rounded-xl bg-white/5 border border-white/10 grid grid-cols-5 grid-rows-5 gap-px p-2 shrink-0">
          {Array.from({ length: 25 }).map((_, i) => (
            <div key={i} className={`rounded-[2px] ${[0,1,2,4,5,6,10,12,14,15,16,18,19,20,21,22,24].includes(i) ? 'bg-primary/40' : 'bg-white/5'}`} />
          ))}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-xs text-success font-medium">Scan detected</span>
          </div>
          <div className="h-2 w-full bg-gradient-to-r from-primary/30 to-primary-end/10 rounded-full" />
          <div className="h-2 w-3/4 bg-white/5 rounded-full mt-1.5" />
        </div>
      </div>
    ),
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
    ),
    title: 'Real Time Notifications',
    description: 'Get notified immediately on your phone when someone is at your door.',
    span: 'col-span-1',
    visual: (
      <div className="mt-6 space-y-2">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/8">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/30 to-primary-end/20 flex items-center justify-center shrink-0">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /></svg>
          </div>
          <div>
            <p className="text-[11px] font-medium text-text-primary">Visitor at Front Door</p>
            <p className="text-[10px] text-text-muted">Just now</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/5 opacity-50">
          <div className="w-8 h-8 rounded-full bg-white/5 shrink-0" />
          <div>
            <div className="h-2 w-20 bg-white/10 rounded" />
            <div className="h-2 w-12 bg-white/5 rounded mt-1" />
          </div>
        </div>
      </div>
    ),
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
    title: 'Visitor Logs',
    description: 'Track when visitors scanned your doorbell with detailed timestamps.',
    span: 'col-span-1',
    visual: (
      <div className="mt-6 space-y-1.5">
        {['9:41 AM', '11:23 AM', '2:15 PM'].map((time, i) => (
          <div key={i} className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/3 border border-white/5" style={{ opacity: 1 - i * 0.2 }}>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="text-[11px] text-text-secondary">Visitor #{3 - i}</span>
            </div>
            <span className="text-[10px] text-text-muted">{time}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
    title: 'Phone Backup Contact',
    description: 'Add your phone number as fallback. Never miss a notification.',
    span: 'col-span-1 md:col-span-2',
    visual: (
      <div className="mt-6 flex items-center gap-4">
        <div className="flex-1 flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/8">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary shrink-0">
            <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
            <line x1="12" y1="18" x2="12.01" y2="18" />
          </svg>
          <span className="text-xs text-text-secondary">+1 (555) ***-**42</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-success/10 border border-success/20">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-success">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span className="text-xs text-success font-medium">Verified</span>
        </div>
      </div>
    ),
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: 'No Hardware Required',
    description: 'Works instantly. Just print your QR code and stick it on your door.',
    span: 'col-span-1',
    visual: (
      <div className="mt-6 flex items-center justify-center">
        <div className="relative">
          <div className="w-16 h-20 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-text-muted">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
            </svg>
          </div>
          <div className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-success/20 border border-success/30 flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-success"><polyline points="20 6 9 17 4 12" /></svg>
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
    title: 'Privacy First',
    description: 'No cameras. No recordings. No tracking. Just simple, private notifications.',
    span: 'col-span-1',
    visual: (
      <div className="mt-6 flex items-center gap-3">
        {['No Cameras', 'No Audio', 'No Tracking'].map((item, i) => (
          <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-success/5 border border-success/15">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-success"><polyline points="20 6 9 17 4 12" /></svg>
            <span className="text-[10px] text-success/80 whitespace-nowrap">{item}</span>
          </div>
        ))}
      </div>
    ),
  },
];

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="features" ref={ref} className="relative py-28 px-8 overflow-hidden">
      {/* Doodles */}
      <Sparkle className="absolute top-20 left-[8%] opacity-50" size={22} delay={0.2} />
      <DoodleCircle className="absolute top-32 right-[5%] opacity-40" size={70} />
      <Sparkle className="absolute bottom-28 right-[12%] opacity-40" size={18} delay={0.6} />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm text-text-muted uppercase tracking-widest mb-4">Features</p>
          <h2 className="heading-font text-4xl sm:text-5xl lg:text-6xl mb-5">
            Everything You Need.{' '}
            <span className="gradient-text">Nothing You Don't.</span>
          </h2>
          <SquiggleLine className="mx-auto mt-2 mb-4" />
          <p className="text-text-secondary max-w-lg mx-auto text-lg">
            A smarter way to know who's at your door.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl bg-surface border border-border hover:border-primary/20 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 ${feature.span}`}
            >
              {/* Subtle top-left gradient glow on hover */}
              <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-primary/5 to-transparent rounded-full -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative p-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/10 to-primary-end/5 text-primary flex items-center justify-center mb-5 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {feature.description}
                </p>
                {feature.visual}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
