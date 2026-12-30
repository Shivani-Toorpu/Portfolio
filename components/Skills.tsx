'use client';
import { useState, useRef, type PointerEvent } from 'react';
import {
  animate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react';
import { projects } from '@/data/projects';
import { skillGroups } from '@/data/skills';
import type { CSSProperties } from 'react';

const skills = skillGroups.flatMap((group) => group.skills);
const colors = [
  '#80caff',
  '#ffad8a',
  '#77afff',
  '#ffdd75',
  '#7eb8ff',
  '#fbb4c4',
  '#bb9fff',
  '#60dbff',
  '#90d876',
  '#dddfff',
  '#ffffff',
  '#6bdcff',
  '#efb7ff',
  '#83bcff',
  '#ffce93',
  '#7de49c',
  '#ff8378',
  '#ffc684',
  '#ff957d',
  '#fff',
  '#ff916a',
  '#ffda87',
  '#fff',
  '#9dec81',
];

const additional: Record<string, number[]> = {
  'React.js': [2, 4],
  'Node.js': [2],
  'Express.js': [2],
  SQL: [1],
  'REST APIs': [1, 2],
  Git: [0, 1, 2, 3, 4],
  GitHub: [0, 1, 2, 3, 4],
  Swagger: [2],
  Vercel: [2, 4],
  JavaScript: [1, 4],
};
export default function Skills() {
  const [chosen, choose] = useState('');
  const globe = useRef<HTMLDivElement>(null);
  const yaw = useMotionValue(0);
  const tilt = useMotionValue(0);
  const reduced = useReducedMotion();
  const drag = useRef<{
    id: number;
    x: number;
    y: number;
    angle: number;
    pitch: number;
    moved: boolean;
  } | null>(null);
  const suppressClick = useRef(false);
  useMotionValueEvent(yaw, 'change', (v) =>
    globe.current?.style.setProperty('--yaw', v + 'deg')
  );
  useMotionValueEvent(tilt, 'change', (v) =>
    globe.current?.style.setProperty('--pitch', v + 'deg')
  );
  function start(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0 || reduced) return;
    yaw.stop();
    tilt.stop();
    suppressClick.current = false;
    drag.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      angle: yaw.get(),
      pitch: tilt.get(),
      moved: false,
    };
  }
  function turn(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x,
      dy = e.clientY - d.y;
    if (!d.moved) {
      if (Math.hypot(dx, dy) < 6) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(d.id);
      e.currentTarget.dataset.dragging = 'true';
    }
    const sensitivity = 180 / e.currentTarget.clientWidth;
    yaw.set(d.angle + dx * sensitivity);
    tilt.set(Math.max(-75, Math.min(75, d.pitch - dy * sensitivity)));
  }
  function release(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    delete e.currentTarget.dataset.dragging;
    if (!d.moved) return;
    suppressClick.current = true;
    if (e.type === 'pointerup') {
      animate(
        yaw,
        yaw.get() + Math.max(-80, Math.min(80, yaw.getVelocity() * 0.16)),
        { type: 'spring', stiffness: 80, damping: 19 }
      );
    }
  }
  const evidence = projects.filter(
    (p, i) =>
      p.repo.toLowerCase() !== 'quickroute' &&
      (p.tags.some((t) => t === chosen) || additional[chosen]?.includes(i))
  );
  return (
    <div className="kit">
      <div
        className="globe"
        ref={globe}
        onPointerDown={start}
        onPointerMove={turn}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
        onClickCapture={(e) => {
          if (e.detail && suppressClick.current) {
            e.stopPropagation();
            suppressClick.current = false;
          }
        }}
        onKeyDown={(e) => {
          if (reduced) return;
          const step = (
            { ArrowLeft: -25, ArrowRight: 25 } as Record<string, number>
          )[e.key];
          if (step) {
            e.preventDefault();
            animate(yaw, yaw.get() + step, {
              type: 'spring',
              stiffness: 160,
              damping: 23,
            });
          }
        }}
      >
        <div className="spin">
          {skills.map(({ name, icon: Icon }, i) => {
            // Distribute the icons over a Fibonacci sphere.
            const y = 1 - (2 * i + 1) / skills.length;
            const angle = i * Math.PI * (3 - Math.sqrt(5));
            const r = Math.sqrt(1 - y * y);
            return (
              <span
                key={name}
                style={
                  {
                    transform:
                      'translate3d(' +
                      (42 * r * Math.cos(angle)).toFixed(3) +
                      'cqw,' +
                      (42 * y).toFixed(3) +
                      'cqw,' +
                      (42 * r * Math.sin(angle)).toFixed(3) +
                      'cqw)',
                    color: colors[i],
                  } as CSSProperties
                }
              >
                <button
                  type="button"
                  aria-label={name}
                  aria-pressed={chosen === name}
                  onClick={() => choose(name)}
                >
                  <Icon title={name} />
                </button>
              </span>
            );
          })}
        </div>
      </div>
      <div>
        <small>Tech stack</small>
        <h3>My toolkit</h3>
        <p>
          I like following a request from the first click through the API to the
          database and back. I also work with data and machine learning, and use
          version control, testing and cloud tools to bring those pieces
          together.
        </p>
        <div className="links" aria-live="polite">
          {chosen && chosen + ' · '}
          {!chosen ? (
            'Drag to rotate or select a tool'
          ) : evidence.length ? (
            evidence.map((p) => (
              <a href={'#' + p.repo} key={p.repo}>
                {p.title} ↗
              </a>
            ))
          ) : ['Next.js', 'Tailwind CSS'].includes(chosen) ? (
            <a href="#home">This portfolio ↑</a>
          ) : (
            <a href="/resume.pdf">Technical background ↗</a>
          )}
        </div>
      </div>
    </div>
  );
}
