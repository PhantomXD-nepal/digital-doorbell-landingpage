import { motion } from 'framer-motion';

/**
 * Hand-drawn SVG doodle elements for visual flair.
 * Place these absolutely within relative containers.
 */

// Squiggly underline
export function SquiggleLine({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
      width="200" height="12" viewBox="0 0 200 12" fill="none"
      className={className}
    >
      <motion.path
        d="M2 6C20 2 30 10 48 6C66 2 76 10 94 6C112 2 122 10 140 6C158 2 168 10 186 6"
        stroke="url(#squigGrad)" strokeWidth="2" strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      />
      <defs>
        <linearGradient id="squigGrad" x1="0" y1="0" x2="200" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fd2601" stopOpacity="0.5" />
          <stop offset="1" stopColor="#f37e1c" stopOpacity="0.2" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}

// Curved arrow pointing right/down
export function CurvedArrow({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      width="80" height="80" viewBox="0 0 80 80" fill="none"
      className={className}
    >
      <motion.path
        d="M10 15C25 10 55 8 65 30C75 52 55 65 35 60"
        stroke="#fd2601" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.3"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.3 }}
      />
      <motion.path
        d="M40 55L35 60L42 62"
        stroke="#fd2601" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.3"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 1.4 }}
      />
    </motion.svg>
  );
}

// Small star / sparkle
export function Sparkle({ className = '', size = 24, delay = 0 }: { className?: string; size?: number; delay?: number }) {
  return (
    <motion.svg
      initial={{ opacity: 0, scale: 0, rotate: -30 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, type: 'spring', stiffness: 200 }}
      width={size} height={size} viewBox="0 0 24 24" fill="none"
      className={className}
    >
      <motion.path
        d="M12 2L13.5 9.5L20 8L14.5 12L20 16L13.5 14.5L12 22L10.5 14.5L4 16L9.5 12L4 8L10.5 9.5L12 2Z"
        fill="#f37e1c" fillOpacity="0.15"
        stroke="#f37e1c" strokeWidth="0.5" strokeOpacity="0.3"
        animate={{ opacity: [0.15, 0.4, 0.15] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.svg>
  );
}

// Circle doodle (ring)
export function DoodleCircle({ className = '', size = 60 }: { className?: string; size?: number }) {
  return (
    <motion.svg
      initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      width={size} height={size} viewBox="0 0 60 60" fill="none"
      className={className}
    >
      <motion.circle
        cx="30" cy="30" r="24"
        stroke="#fd2601" strokeWidth="1.2" strokeOpacity="0.2"
        strokeDasharray="4 6"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
      />
    </motion.svg>
  );
}

// Zigzag / lightning bolt
export function ZigZag({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      width="30" height="50" viewBox="0 0 30 50" fill="none"
      className={className}
    >
      <motion.path
        d="M15 2L5 20H15L8 48"
        stroke="#f37e1c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.25"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      />
    </motion.svg>
  );
}

// Dots cluster
export function DotCluster({ className = '' }: { className?: string }) {
  const dots = [
    { cx: 4, cy: 4 },
    { cx: 16, cy: 6 },
    { cx: 8, cy: 16 },
    { cx: 20, cy: 18 },
    { cx: 12, cy: 28 },
    { cx: 26, cy: 10 },
    { cx: 2, cy: 24 },
  ];

  return (
    <motion.svg
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      width="30" height="32" viewBox="0 0 30 32" fill="none"
      className={className}
    >
      {dots.map((dot, i) => (
        <motion.circle
          key={i}
          cx={dot.cx} cy={dot.cy} r="1.5"
          fill="#fd2601" fillOpacity="0.2"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08, duration: 0.3, type: 'spring' }}
        />
      ))}
    </motion.svg>
  );
}

// Loopy underline
export function LoopyLine({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      width="140" height="20" viewBox="0 0 140 20" fill="none"
      className={className}
    >
      <motion.path
        d="M2 14C12 14 12 4 22 4C32 4 32 14 42 14C52 14 52 4 62 4C72 4 72 14 82 14C92 14 92 4 102 4C112 4 112 14 122 14C132 14 132 4 138 4"
        stroke="#fd2601" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: 'easeOut' }}
      />
    </motion.svg>
  );
}
