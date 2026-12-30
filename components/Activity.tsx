'use client';
import days from '@/data/activity.json';
import { useState, useEffect, useRef } from 'react';
const leetcode = 'https://leetcode.com/u/Shivani_Toorpu/';
const stats = [
  [
    439,
    <a key="lc" href={leetcode}>
      LeetCode problems ↗
    </a>,
  ],
  [
    1741,
    <a key="rating" href={leetcode}>
      LeetCode contest rating ↗
    </a>,
  ],
  [
    300,
    <span key="combined">
      <a href="https://www.hackerrank.com/profile/Toorpu_Shivani">
        HackerRank ↗
      </a>{' '}
      + <a href="https://www.codechef.com/users/shivani_toorpu">CodeChef ↗</a>{' '}
      problems
    </span>,
  ],
] as const;
export default function Activity() {
  const [day, selectDay] = useState(days.length - 1);
  const [label, set] = useState(''),
    [fraction, progress] = useState(1);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let id = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function tick(now: number) {
        const p = matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 1
          : Math.min(1, Math.max(0, (now - start) / 950));
        progress(1 - (1 - p) ** 3);
        if (p < 1) id = requestAnimationFrame(tick);
      }
      id = requestAnimationFrame(tick);
    });
    observer.observe(ref.current!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(id);
    };
  }, []);
  function describe([date, n]: (typeof days)[number]) {
    return date + ' · ' + n + ' contribution' + (n === 1 ? '' : 's');
  }
  return (
    <section id="activity">
      <small>05 / Activity · December 2026 snapshot</small>
      <h2>
        In <em>numbers.</em>
      </h2>
      <div ref={ref} className="metrics">
        {stats.map(([n, label]) => (
          <div key={n}>
            <b>
              {Math.round(n * fraction)}
              {n === 300 && '+'}
            </b>
            {label}
          </div>
        ))}
      </div>
      <div className="activity">
        <a href="https://github.com/Shivani-Toorpu">GitHub contributions ↗</a>
        <output>{label || '28 Dec 2025 – 30 Dec 2026'}</output>
        <div className="heat" onPointerLeave={() => set('')}>
          <input
            className="sr-only"
            type="range"
            min={0}
            max={days.length - 1}
            value={day}
            aria-label="GitHub contributions by day"
            aria-valuetext={describe(days[day])}
            onFocus={() => set(describe(days[day]))}
            onBlur={() => set('')}
            onChange={(e) => {
              const i = e.target.valueAsNumber;
              selectDay(i);
              set(describe(days[i]));
            }}
          />
          {days.map((entry, i) => {
            const [date, , level] = entry;
            const info = describe(entry);
            return (
              <span
                key={date}
                data-level={level}
                data-current={day === i || undefined}
                title={info}
                onPointerEnter={() => set(info)}
                onClick={() => set(info)}
              />
            );
          })}
        </div>
        <div className="legend">
          Less{' '}
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} data-level={i} />
          ))}{' '}
          More
        </div>
      </div>
    </section>
  );
}
