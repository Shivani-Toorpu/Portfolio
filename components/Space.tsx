'use client';
import { useEffect, useRef } from 'react';

// Cache spiral dust once rather than generating thousands of points per frame.
function galaxy() {
  const disc = document.createElement('canvas');
  disc.width = disc.height = 900;
  const g = disc.getContext('2d')!;
  g.translate(450, 450);
  g.globalCompositeOperation = 'lighter';
  const glow = g.createRadialGradient(0, 0, 0, 0, 0, 450);
  glow.addColorStop(0, '#ffeafa');
  glow.addColorStop(0.1, '#e5acff99');
  glow.addColorStop(0.45, '#703cef38');
  glow.addColorStop(1, 'transparent');
  g.fillStyle = glow;
  g.fillRect(-450, -450, 900, 900);
  for (let i = 0; i < 24000; i++) {
    const r = Math.random() ** 1.5 * 404;
    const angle =
      ((i % 3) * 2 * Math.PI) / 3 +
      Math.sqrt(r) * 0.34 +
      (Math.random() + Math.random() - 1) * 1.25;
    const size = Math.random() ** 4 * 3 + 0.5;
    g.fillStyle = i % 3 ? '#897eff' : '#ffcaff';
    g.globalAlpha = (1 - r / 415) * 0.55;
    g.fillRect(Math.cos(angle) * r, Math.sin(angle) * r, size, size);
  }
  return disc;
}
export default function Space() {
  const planets = useRef<HTMLDivElement>(null);
  const sky = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = sky.current!,
      ctx = canvas.getContext('2d');
    if (!ctx) return;
    const disc = galaxy(),
      reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const stars = Array.from({ length: 380 }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: Math.random(),
      phase: Math.random() * 6.28,
    }));
    // Sample across the entire document, keeping neighboring planets apart.
    const field = planets.current!;
    const count = field.children.length;
    let index = 0;
    for (const planet of field.children as HTMLCollectionOf<HTMLElement>) {
      planet.style.top =
        ((index + 0.12 + Math.random() * 0.73) * 100) / count + '%';
      index++;
      planet.style.left =
        (Math.random() < 0.5 ? 4 + Math.random() * 8 : 88 + Math.random() * 8) +
        '%';
      planet.style.width = 17 + Math.random() * 12 + 'vmin';
      planet.style.filter =
        'hue-rotate(' + Math.floor(Math.random() * 360) + 'deg)';
      planet.style.animationDelay = -Math.random() * 10 + 's';
    }
    let w = 0,
      h = 0,
      mx = -500,
      my = -500,
      frame = 0,
      last = -100,
      burst = -2000,
      bx = 0,
      by = 0;
    const draw = (now: number) => {
      const still = reduce.matches;
      if (!still) frame = requestAnimationFrame(draw);
      if (!still && now - last < 32) return;
      last = now;
      const t = still ? 0 : now,
        scroll = still ? 0 : scrollY;
      ctx.clearRect(0, 0, w, h);
      const drift = mx < 0 || still ? 0 : mx / w - 0.5;
      for (let i = 0; i < 2; i++) {
        ctx.save();
        ctx.translate(
          w * (i ? 0.09 : 0.89) + drift * 26,
          (((i ? 0.86 : 0.26) * h - ((scroll * 0.13) % (h * 1.7)) + h * 2.05) %
            (h * 1.7)) -
            h * 0.35
        );
        ctx.rotate(i ? 0.42 : -0.54);
        ctx.scale(1, 0.43);
        ctx.rotate(t * 0.000014);
        ctx.globalAlpha = i ? 0.24 : 0.48;
        const size = Math.min(w * 0.62, 730);
        ctx.drawImage(disc, -size / 2, -size / 2, size, size);
        ctx.restore();
      }
      for (const s of stars) {
        const x = s.x * w + drift * s.z * 20,
          y = (s.y * h - ((scroll * (0.02 + 0.09 * s.z)) % h) + h) % h;
        const dist = Math.hypot(x - mx, y - my);
        const near = still ? 0 : Math.max(0, 1 - dist / 125);
        const r = 0.32 + s.z ** 5 * 1.05 + near * 1.5;
        ctx.globalAlpha = Math.min(
          1,
          0.42 + Math.sin(s.phase + t * 0.001) * 0.22 + near
        );
        ctx.fillStyle = s.z > 0.7 ? '#fff' : '#b7bcff';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        if (near > 0.3) {
          ctx.strokeStyle = 'rgba(148,163,255,' + near * 0.36 + ')';
          ctx.beginPath();
          ctx.moveTo(mx, my);
          ctx.lineTo(x, y);
          ctx.stroke();
        }
      }
      if (still) return;
      const age = (t - burst) / 1300;
      const cycle = (t + 600) / 6800;
      const p = age < 1 ? age : (cycle % 1) * 3.2;
      if (p < 1) {
        const x = age < 1 ? bx - p * 310 : w * (1.04 - p * 0.86);
        const y =
          age < 1
            ? by + p * 145
            : h * (0.08 + Math.sin(Math.floor(cycle)) * 0.16 + p * 0.65);
        const trail = ctx.createLinearGradient(x, y, x + 160, y - 75);
        trail.addColorStop(0, '#fff');
        trail.addColorStop(0.15, '#9fdcff');
        trail.addColorStop(1, '#6b5aff00');
        ctx.globalAlpha = 1 - p ** 3;
        ctx.strokeStyle = trail;
        ctx.lineWidth = 1.5;
        ctx.shadowColor = '#8eaaff';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + 160, y - 75);
        ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(x, y, 2.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.lineWidth = 1;
      }
    };
    function resize() {
      w = innerWidth;
      h = innerHeight;
      const d = Math.min(devicePixelRatio, 2);
      canvas.width = w * d;
      canvas.height = h * d;
      ctx!.setTransform(d, 0, 0, d, 0, 0);
      cancelAnimationFrame(frame);
      last = -100;
      draw(performance.now());
      progress();
    }
    function move(e: PointerEvent) {
      if (reduce.matches) return;
      mx = e.clientX;
      my = e.clientY;
      field.style.translate =
        (mx / w - 0.5) * 24 + 'px ' + (my / h - 0.5) * 18 + 'px';
    }
    function shoot(e: PointerEvent) {
      bx = e.clientX;
      by = e.clientY;
      burst = performance.now();
      move(e);
    }
    const comet = document.querySelector<HTMLElement>('.scroll-comet')!;
    function progress() {
      const p = Math.min(
        1,
        Math.max(
          0,
          scrollY / Math.max(1, document.documentElement.scrollHeight - h)
        )
      );
      comet.style.transform =
        'translate3d(' +
        ((1 - p) * (w - 48) + 24) +
        'px,' +
        (24 + p * (h - 48)) +
        'px,0) rotate(' +
        -Math.atan2(h - 48, w - 48) +
        'rad)';
    }
    const observer = new ResizeObserver(progress);
    observer.observe(document.body);
    resize();
    progress();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', shoot);
    window.addEventListener('scroll', progress, { passive: true });
    reduce.addEventListener('change', resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', shoot);
      observer.disconnect();
      window.removeEventListener('scroll', progress);
      reduce.removeEventListener('change', resize);
    };
  }, []);
  return (
    <>
      <div aria-hidden="true" className="scroll-comet" />
      <canvas ref={sky} className="sky" aria-hidden="true" />
      <div className="planet-layer" aria-hidden="true">
        <div ref={planets}>
          {Array.from({ length: 9 }, (_, i) => (
            <div key={i} className="orbit">
              <div className="planet">{i % 2 === 0 && <i />}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
