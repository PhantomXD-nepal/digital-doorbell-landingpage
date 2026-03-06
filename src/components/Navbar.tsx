import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from 'framer-motion';

export default function Navbar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const [lastScrollY, setLastScrollY] = useState(0);

  useMotionValueEvent(scrollY, 'change', (latest: number) => {
    // Hide on fast scroll down, show on scroll up
    if (latest > lastScrollY && latest > 200) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setLastScrollY(latest);
    setCollapsed(latest > 60);
  });

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Security', href: '#security' },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{
        y: hidden ? -100 : 0,
        opacity: hidden ? 0 : 1,
      }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center"
    >
      <motion.nav
        layout
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className={`
          flex items-center justify-between transition-colors duration-500
          ${collapsed
            ? 'mt-4 mx-4 px-3 py-2 rounded-full bg-surface/85 backdrop-blur-2xl border border-border shadow-2xl shadow-black/40 max-w-2xl w-auto'
            : 'mt-0 mx-0 px-8 py-4 rounded-none bg-transparent backdrop-blur-none border-b border-transparent max-w-7xl w-full'
          }
        `}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 shrink-0">
          <motion.div
            layout
            className="rounded-lg bg-gradient-to-br from-primary to-primary-end flex items-center justify-center"
            style={{
              width: collapsed ? 32 : 36,
              height: collapsed ? 32 : 36,
            }}
            transition={{ duration: 0.4 }}
          >
            <svg
              width={collapsed ? 15 : 18}
              height={collapsed ? 15 : 18}
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
            </svg>
          </motion.div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.3 }}
                className="text-lg font-semibold text-text-primary whitespace-nowrap overflow-hidden"
              >
                SmartQR
              </motion.span>
            )}
          </AnimatePresence>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`
                text-sm text-text-secondary hover:text-text-primary transition-all duration-300 rounded-full hover:bg-white/5
                ${collapsed ? 'px-3.5 py-1.5' : 'px-4 py-2'}
              `}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#cta"
            className={`
              font-medium rounded-full bg-gradient-to-r from-primary to-primary-end text-white 
              hover:shadow-lg hover:shadow-primary/25 hover:scale-105 transition-all duration-300
              ${collapsed ? 'px-4 py-1.5 text-xs' : 'px-5 py-2 text-sm'}
            `}
          >
            Get the App
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-text-secondary hover:text-text-primary transition-colors rounded-full hover:bg-white/5"
          aria-label="Toggle menu"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {mobileOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="4" y1="8" x2="20" y2="8" />
                <line x1="4" y1="16" x2="20" y2="16" />
              </>
            )}
          </svg>
        </button>
      </motion.nav>

      {/* Mobile menu dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={`
              absolute md:hidden bg-surface/95 backdrop-blur-2xl border border-border overflow-hidden shadow-2xl shadow-black/50
              ${collapsed
                ? 'top-16 left-4 right-4 rounded-2xl'
                : 'top-16 left-0 right-0 rounded-none border-t-0'
              }
            `}
          >
            <div className="px-6 py-5 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors px-4 py-3 rounded-xl hover:bg-white/5"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="mt-3 pt-3 border-t border-border">
                <a
                  href="#cta"
                  onClick={() => setMobileOpen(false)}
                  className="block px-5 py-2.5 text-sm font-medium rounded-full bg-gradient-to-r from-primary to-primary-end text-white text-center"
                >
                  Get the App
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
