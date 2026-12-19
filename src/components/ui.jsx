import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

/** Fade-and-rise reveal when a section scrolls into view. */
export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Small mono eyebrow label above section headings, e.g. "01 — ABOUT". */
export function Eyebrow({ children }) {
  return (
    <p className="font-mono text-xs tracking-[0.35em] text-[#c6f000] uppercase">{children}</p>
  );
}

export function SectionHeading({ eyebrow, title, accent }) {
  return (
    <Reveal>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
        {title} {accent && <span className="font-serif italic font-semibold text-gradient">{accent}</span>}
      </h2>
    </Reveal>
  );
}

/** Animated number counter for achievement stats. */
export function Counter({ value, suffix = '', decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display.toLocaleString('en-IN', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}
