import { Fragment } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/** React Bits-style BlurText: words un-blur and rise one after another when scrolled into view. */
export function BlurText({ lines, accent, highlightLast = false, className }: { lines: string[]; accent?: string; highlightLast?: boolean; className?: string }) {
  const reducedMotion = useReducedMotion();
  let wordIndex = 0;
  return <h2 className={className}>{lines.map((line, lineIndex) => {
    const words = line.split(' ');
    return <Fragment key={line}>{lineIndex > 0 && <br/>}{words.map((word, index) => {
      const order = wordIndex++;
      const last = lineIndex === lines.length - 1 && index === words.length - 1;
      return <Fragment key={`${word}-${order}`}>{index > 0 && ' '}<motion.span className={last && highlightLast ? 'blur-word heading-accent' : 'blur-word'} initial={false} viewport={{ once: true, amount: 0.6 }}
        whileInView={reducedMotion ? { opacity: 1, y: 0 } : { opacity: [0, 1], y: [18, 0], filter: ['blur(8px)', 'blur(0px)'] }}
        transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.2, 0.7, 0.2, 1], delay: reducedMotion ? 0 : order * 0.07 }}>
        {word}{last && accent ? <span className="heading-accent">{accent}</span> : null}
      </motion.span></Fragment>;
    })}</Fragment>;
  })}</h2>;
}
