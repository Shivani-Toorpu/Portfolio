'use client';
import Image from 'next/image';
import { useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type Card = { title: string; author?: string; href?: string } & (
  { src: string; art?: never } | { art: ReactNode; src?: never }
);
type Props = {
  kind: string;
  label: string;
  icon: ReactNode;
  items: Card[];
};

export default function CardFan({ kind, label, icon, items }: Props) {
  const [selected, select] = useState(items.length - 1);
  const track = useRef<HTMLDivElement>(null);
  function move(direction: number) {
    const el = track.current!;
    const end = el.scrollWidth - el.clientWidth;
    const wrap =
      direction === 1 ? el.scrollLeft >= end - 1 : el.scrollLeft <= 1;
    el.scrollTo({
      left: wrap
        ? direction === 1
          ? 0
          : end
        : el.scrollLeft + direction * el.clientWidth,
    });
  }
  const active = items[selected];
  return (
    <div className={kind + ' collection'}>
      <small>
        {icon}
        {label}
        {items.length > 5 && (
          <span className="shelf-controls">
            {[-1, 1].map((dir) => (
              <button
                key={dir}
                type="button"
                aria-label={
                  dir === 1
                    ? 'Next movies and series'
                    : 'Previous movies and series'
                }
                onClick={() => move(dir)}
              >
                {dir === 1 ? (
                  <ChevronRight size={17} />
                ) : (
                  <ChevronLeft size={17} />
                )}
              </button>
            ))}
          </span>
        )}
        {active.href && (
          <a
            href={active.href}
            aria-label={`Visit ${active.title}`}
            className="ml-auto grid size-8 place-items-center text-lg"
          >
            ↗
          </a>
        )}
      </small>
      <div className="posters" ref={track}>
        {items.map(({ title, author, src, art }, i) => {
          return (
            <button
              key={title}
              type="button"
              aria-label={author ? title + ' by ' + author : title}
              aria-pressed={selected === i}
              onClick={() => select(i)}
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
            </button>
          );
        })}
      </div>
    </div>
  );
}
