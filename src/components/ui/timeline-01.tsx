import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Building2, Calendar, type LucideIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export interface TimelineItem {
  title: string;
  company: string;
  period: string;
  description: string[];
  technologies: string[];
  icon?: LucideIcon;
}

/** Supplied timeline-01 layout, fed by props and animated as it scrolls into view. */
export default function Timeline({ items, label, className }: { items: TimelineItem[]; label: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const once = { once: true, amount: 0.3 };

  return <div ref={ref} className={cn('timeline-01 relative ml-3 max-w-[720px]', className)}>
    <div className="absolute top-4 bottom-0 left-0 border-l-2 border-border" aria-hidden="true"/>
    <motion.div className="timeline-01-progress absolute top-4 bottom-0 left-0 w-0.5 origin-top bg-accent" aria-hidden="true" style={{ scaleY: lineScale }}/>
    <ol aria-label={label} className="m-0 list-none p-0">
    {items.map(({ company, description, period, technologies, title, icon: Icon = Building2 }, index) => <li className="relative pb-12 pl-8 last:pb-0" key={`${company}-${title}`}>
      <motion.div aria-hidden="true" className="absolute top-3 left-px h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-background ring-4 ring-background"
        initial={false} whileInView={reducedMotion ? { scale: 1 } : { scale: [0, 1.35, 1] }} viewport={once} transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : index * 0.08 }}/>
      <motion.div className="space-y-3" initial={false} viewport={once}
        whileInView={reducedMotion ? { opacity: 1, x: 0 } : { opacity: [0, 1], x: [36, 0], filter: ['blur(6px)', 'blur(0px)'] }}
        transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.2, 0.7, 0.2, 1], delay: reducedMotion ? 0 : index * 0.08 }}>
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-secondary">
            <Icon className="h-5 w-5 text-accent" aria-hidden="true"/>
          </div>
          <span className="min-w-0 text-base font-medium text-foreground">{company}</span>
        </div>
        <div>
          <h3 className="m-0 font-sans text-xl font-semibold tracking-[-0.01em] text-foreground">{title}</h3>
          <div className="mt-2 flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <Calendar className="h-4 w-4 shrink-0" aria-hidden="true"/>
            <span>{period}</span>
          </div>
        </div>
        {description.map(paragraph => <p className="text-pretty text-sm leading-[1.8] text-muted-foreground sm:text-[15px]" key={paragraph}>{paragraph}</p>)}
        <ul className="flex list-none flex-wrap gap-2 p-0 pt-1">
          {technologies.map((technology, techIndex) => <motion.li key={technology} initial={false} viewport={once}
            whileInView={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: [0, 1], scale: [0.8, 1] }}
            transition={{ duration: reducedMotion ? 0 : 0.35, delay: reducedMotion ? 0 : 0.35 + techIndex * 0.06 }}>
            <Badge className="rounded-full border-border bg-secondary font-mono text-[11px] font-medium text-foreground hover:bg-secondary" variant="secondary">{technology}</Badge>
          </motion.li>)}
        </ul>
      </motion.div>
    </li>)}
    </ol>
  </div>;
}
