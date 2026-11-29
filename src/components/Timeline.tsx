import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { useInView } from '../deck/useInView';

export type TimelineItem = { time: string; title: string; body?: ReactNode };

const PER_ROW = 3;

export default function Timeline({ items }: { items: TimelineItem[] }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);
  const reduce = useReducedMotion();

  const rows: TimelineItem[][] = [];
  for (let i = 0; i < items.length; i += PER_ROW) {
    rows.push(items.slice(i, i + PER_ROW));
  }

  return (
    <div className="tl" ref={ref}>
      {rows.map((row, r) => (
        <div className="tl-row" key={r}>
          <div className="tl-line">
            <motion.span
              className="tl-line-fill"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: inView ? 1 : 0 }}
              transition={{
                delay: 0.1 + r * 0.25,
                duration: reduce ? 0 : 0.9,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          </div>
          <div className="tl-items">
            {row.map((it, i) => (
              <motion.div
                key={i}
                className="tl-item"
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{
                  delay: 0.15 + (r * PER_ROW + i) * 0.12,
                  duration: reduce ? 0 : 0.5,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <span className="tl-dot" />
                <div className="tl-content">
                  <span className="chip tl-time">{it.time}</span>
                  <h3>{it.title}</h3>
                  {it.body && <p>{it.body}</p>}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
