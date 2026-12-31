'use client';
import { useEffect, useRef, type PointerEvent } from 'react';
import { skillGroups } from '@/data/skills';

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

// Fibonacci points stay fixed in the toolkit's local coordinate system.
const points = skills.map((_, i) => {
  const y = 1 - (2 * i + 1) / skills.length;
  const a = i * Math.PI * (3 - Math.sqrt(5));
  const r = Math.sqrt(1 - y * y);
  return { x: r * Math.cos(a), y, z: r * Math.sin(a) };
});

function project(container: HTMLDivElement, yaw: number, pitch: number) {
  const a = (yaw * Math.PI) / 180,
    b = (pitch * Math.PI) / 180;
  const ca = Math.cos(a),
    sa = Math.sin(a),
    cb = Math.cos(b),
    sb = Math.sin(b);
  const positions = points.map(({ x, y, z }) => {
    const side = x * ca + z * sa,
      back = z * ca - x * sa;
    const depth = back * cb + y * sb;
    return { side, depth, top: y * cb - back * sb };
  });
  positions.forEach(({ side, depth, top }, i) => {
    // Soften distant logos as they pass behind a nearer one.
    const covered =
      depth < 0 &&
      positions.some(
        (other) =>
          other.depth > 0 &&
          (other.side - side) ** 2 + (other.top - top) ** 2 < 0.035
      );
    const icon = container.children[i] as HTMLElement;
    icon.style.transform =
      'translate3d(' +
      (side * 41).toFixed(2) +
      'cqw,' +
      (top * 41).toFixed(2) +
      'cqw,' +
      (depth * 41).toFixed(2) +
      'cqw) scale(' +
      (1 + depth * 0.14).toFixed(2) +
      ')';
    icon.style.opacity = String(
      covered ? 0.09 : Math.min(1, 0.78 + depth * 0.48)
    );
    icon.style.filter =
      depth < -0.35
        ? 'blur(' + ((-depth - 0.35) * 1.65).toFixed(2) + 'px)'
        : 'none';
  });
}
export default function Skills() {
  const spin = useRef<HTMLDivElement>(null);
  const momentum = useRef(0);
  const angles = useRef({ yaw: 0, pitch: 0 });
  const drag = useRef<{
    id: number;
    x: number;
    y: number;
    angle: number;
    pitch: number;
    last: number;
  } | null>(null);
  useEffect(() => {
    const el = spin.current!;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0,
      last = 0,
      visible = false;
    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(50, now - last);
      if (dt < 16 || drag.current) return;
      last = now;
      momentum.current *= Math.exp(-dt / 310);
      const a = angles.current;
      a.yaw = (a.yaw + dt * (0.01 + momentum.current)) % 360;
      project(el, a.yaw, a.pitch);
    }
    function play() {
      cancelAnimationFrame(frame);
      if (visible && !reduce.matches && !document.hidden)
        frame = requestAnimationFrame(tick);
    }
    project(el, 0, 0);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      play();
    });
    observer.observe(el);
    reduce.addEventListener('change', play);
    document.addEventListener('visibilitychange', play);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      reduce.removeEventListener('change', play);
      document.removeEventListener('visibilitychange', play);
    };
  }, []);
  function start(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.dataset.dragging = 'true';
    momentum.current = 0;
    drag.current = {
      last: e.timeStamp,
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
    const yaw = d.angle + dx * sensitivity;
    const pitch = Math.max(-75, Math.min(75, d.pitch - dy * sensitivity));
    momentum.current = Math.max(
      -0.32,
      Math.min(
        0.32,
        (yaw - angles.current.yaw) / Math.max(8, e.timeStamp - d.last)
      )
    );
    d.last = e.timeStamp;
    angles.current = { yaw, pitch };
    project(spin.current!, yaw, pitch);
  }
  function release(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (e.type !== 'pointerup' || e.timeStamp - d.last > 85)
      momentum.current = 0;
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
        <div ref={spin} className="spin">
          {skills.map(({ name, icon: Icon }, i) => (
            <span
              key={name}
              style={{
                color: colors[i],
                transform:
                  'translate3d(' +
                  (points[i].x * 41).toFixed(2) +
                  'cqw,' +
                  (points[i].y * 41).toFixed(2) +
                  'cqw,' +
                  (points[i].z * 41).toFixed(2) +
                  'cqw)',
              }}
            >
              <Icon title={name} />
            </span>
          ))}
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
