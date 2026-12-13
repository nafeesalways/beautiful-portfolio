import { createContext, useContext, useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { cn } from '@/lib/utils';

const DockContext = createContext<MotionValue<number> | null>(null);

/** Vertical adaptation of the supplied dock, with stable item centers. */
function Dock({ children, className }: { children: ReactNode; className?: string }) {
  const mouseY = useMotionValue(Infinity);
  return <DockContext.Provider value={mouseY}>
    <nav aria-label="Main navigation" className={cn('side-dock', className)}
      onPointerMove={event => mouseY.set(event.pointerType === 'mouse' ? event.clientY : Infinity)}
      onPointerLeave={() => mouseY.set(Infinity)}>
      {children}
    </nav>
  </DockContext.Provider>;
}

function DockItem({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseY = useContext(DockContext);
  if (!mouseY) throw new Error('DockItem must be inside Dock');
  const reducedMotion = useReducedMotion();
  const target = useTransform(mouseY, value => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect || reducedMotion || !Number.isFinite(value)) return 1;
    return 1 + Math.max(0, 1 - Math.abs(value - rect.top - rect.height / 2) / 130) * 0.28;
  });
  const scale = useSpring(target, { mass: 0.1, stiffness: 180, damping: 16 });
  return <motion.div ref={ref} className={cn('dock-item', className)} style={{ scale }}>{children}</motion.div>;
}

function DockIcon({ children }: { children: ReactNode }) {
  return <span className="dock-icon" aria-hidden="true">{children}</span>;
}

function DockLabel({ children }: { children: ReactNode }) {
  return <span className="dock-label" aria-hidden="true">{children}</span>;
}

export { Dock, DockItem, DockIcon, DockLabel };