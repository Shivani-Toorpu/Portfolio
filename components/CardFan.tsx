'use client';
import Image from 'next/image';
import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

type Card = { title: string; author?: string; href?: string } & (
  { src: string; art?: never } | { art: ReactNode; src?: never }
);
type Props = {
  kind: string;
  label: string;
  icon: ReactNode;
  items: Card[];
  initial?: number;
};

export default function CardFan({
  kind,
  label,
  icon,
  items,
  initial = items.length - 1,
}: Props) {
  const [selected, select] = useState(initial);
  const reduce = useReducedMotion();
  const active = items[selected];
  return (
    <div className={kind + ' collection'}>
      <small>
        {icon}
        {label}
      </small>
      <div className="fan-title" aria-live="polite">
        <h3>
          {active.href ? (
            <a href={active.href}>{active.title} ↗</a>
          ) : (
            active.title
          )}
        </h3>
        {active.author && <span className="author">{active.author}</span>}
      </div>
      <div className="posters">
        {items.map(({ title, src, art }, i) => {
          const offset = i / Math.max(1, items.length - 1) - 0.5;
          const angle = offset * 46;
          return (
            <motion.button
              key={title}
              type="button"
              aria-label={title}
              aria-pressed={selected === i}
              onClick={() => select(i)}
              initial={false}
              style={{
                left: 27 + offset * 19 + '%',
                zIndex: items.length - Math.abs(i - selected),
              }}
              animate={{ rotate: angle, y: selected === i ? -9 : 0 }}
              whileHover={reduce ? undefined : { y: -16 }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 320, damping: 25 }
              }
            >
              {src ? (
                <Image
                  src={src}
                  width={260}
                  height={390}
                  sizes="(max-width: 700px) 45vw, 180px"
                  alt=""
                />
              ) : (
                art
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
