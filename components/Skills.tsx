'use client';
import { useRef, type PointerEvent } from 'react';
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

export default function Skills() {
  const angles = useRef({ yaw: 0, pitch: 0 });
  const drag = useRef<{
    id: number;
    x: number;
    y: number;
    angle: number;
    pitch: number;
  } | null>(null);
  function start(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.dataset.dragging = 'true';
    drag.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      angle: angles.current.yaw,
      pitch: angles.current.pitch,
    };
  }
  function turn(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x,
      dy = e.clientY - d.y;
    const sensitivity = 180 / e.currentTarget.clientWidth;
    const yaw = (d.angle + dx * sensitivity) % 360;
    const pitch = Math.max(-75, Math.min(75, d.pitch - dy * sensitivity));
    angles.current = { yaw, pitch };
    e.currentTarget.style.setProperty('--yaw', yaw + 'deg');
    e.currentTarget.style.setProperty('--pitch', pitch + 'deg');
  }
  function release(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    delete e.currentTarget.dataset.dragging;
  }
  return (
    <div className="kit">
      <div
        className="globe"
        onPointerDown={start}
        onPointerMove={turn}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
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
                <Icon title={name} />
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
        <div className="links">Drag to rotate</div>
      </div>
    </div>
  );
}
