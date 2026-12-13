import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

/** React Bits-style CountUp: shows the final value in the HTML, then counts to it once in view. */
export function CountUp({ to, suffix = '', duration = 1.4 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    const node = ref.current;
    if (!inView || reducedMotion || !node) return;
    const controls = animate(0, to, { duration, ease: 'easeOut', onUpdate: value => { node.textContent = `${Math.round(value)}${suffix}`; } });
    return () => { controls.stop(); node.textContent = `${to}${suffix}`; };
  }, [inView, reducedMotion, to, suffix, duration]);
  return <span ref={ref} className="count-up">{`${to}${suffix}`}</span>;
}
