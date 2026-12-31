'use client';
import { useEffect, useRef } from 'react';
import { watchBorders } from './borderStar';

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
  const sky = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = sky.current!,
      ctx = canvas.getContext('2d');
    if (!ctx) return;
    const disc = galaxy(),
      reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const tau = 2 * Math.PI;
    // Keep the same sky through scrolling, resizing and every full turn.
    const phase = Math.random() * tau;
    const galaxies = Array.from({ length: 10 }, (_, i) => ({
      longitude: phase + ((i + Math.random() * 0.65) * tau) / 10,
      latitude: Math.asin(Math.random() - 0.5),
      tilt: (Math.random() - 0.5) * 1.6,
      scale: 0.64 + Math.random() * 0.42,
      opacity: 0.22 + Math.random() * 0.2,
    }));
    const stars = Array.from({ length: 3100 }, () => ({
      longitude: Math.random() * tau,
      latitude: Math.asin(Math.random() * 2 - 1),
      z: Math.random(),
      phase: Math.random() * 6.28,
    }));
    let w = 0,
      h = 0,
      mx = -500,
      my = -500,
      frame = 0,
      last = -100,
      burst = -2000,
      bx = 0,
      by = 0,
      yaw = 0,
      target = 0,
      burstYaw = 0,
      cycleYaw = 0,
      previousCycle = -1;
    // A horizontal field of view of 72 degrees makes five swipes a full turn.
    const view = tau / 5;
    const halfWidth = Math.tan(view / 2);
    const draw = (now: number) => {
      const still = reduce.matches;
      if (!still) frame = requestAnimationFrame(draw);
      const moving = Math.abs(target - yaw) > 0.0001;
      if (!still && !moving && now - last < 32) return;
      yaw =
        moving && !still
          ? yaw + (target - yaw) * (1 - Math.exp(-(now - last) / 70))
          : target;
      last = now;
      const t = still ? 0 : now,
        scroll = still ? 0 : scrollY;
      ctx.clearRect(0, 0, w, h);
      const drift = mx < 0 || still ? 0 : mx / w - 0.5;
      const heading = yaw + scroll * 0.00015 - drift * 0.014;
      const pitch = Math.sin(scroll * 0.00055) * 0.26;
      const focal = w / (2 * halfWidth);
      const vertical = h / (2 * halfWidth);
      const wrap = (angle: number) => angle - tau * Math.round(angle / tau);
      for (const galaxy of galaxies) {
        const angle = wrap(galaxy.longitude - heading);
        if (Math.abs(angle) > 1.05) continue;
        const depth = Math.cos(angle);
        ctx.save();
        ctx.translate(
          w / 2 + focal * Math.tan(angle),
          h / 2 + (vertical * Math.tan(galaxy.latitude - pitch)) / depth
        );
        ctx.rotate(galaxy.tilt);
        ctx.scale(1, 0.43);
        ctx.rotate(t * 0.000014 + galaxy.longitude);
        ctx.globalAlpha = galaxy.opacity;
        const size = (Math.min(w * 0.62, 730) * galaxy.scale) / depth;
        ctx.drawImage(disc, -size / 2, -size / 2, size, size);
        ctx.restore();
      }
      for (const s of stars) {
        const angle = wrap(s.longitude - heading);
        const latitude = s.latitude - pitch;
        if (Math.abs(angle) > view / 2 + 0.01 || Math.abs(latitude) > 0.65)
          continue;
        const x = w / 2 + focal * Math.tan(angle),
          y = h / 2 + (vertical * Math.tan(latitude)) / Math.cos(angle);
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
      if (previousCycle !== Math.floor(cycle)) {
        previousCycle = Math.floor(cycle);
        cycleYaw = yaw;
      }
      const p = age < 1 ? age : (cycle % 1) * 3.2;
      if (p < 1) {
        const origin = age < 1 ? bx - p * 310 : w * (1.04 - p * 0.86);
        const angle = wrap(
          Math.atan((origin - w / 2) / focal) +
            (age < 1 ? burstYaw : cycleYaw) -
            yaw
        );
        if (Math.abs(angle) > 1.35) return;
        const x = w / 2 + focal * Math.tan(angle);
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
    let drag: { id: number; x: number; start: number } | null = null;
    const blocked =
      'a, button, input, textarea, select, summary, dialog, .globe, [contenteditable]';
    function rotate(next: number) {
      target = next;
      if (reduce.matches) draw(performance.now());
    }
    function wheel(e: WheelEvent) {
      if (
        e.ctrlKey ||
        (e.target as Element).closest('dialog, textarea, .globe, nav.open')
      )
        return;
      const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
      if (!dx || (!e.shiftKey && Math.abs(dx) <= Math.abs(e.deltaY))) return;
      e.preventDefault();
      const scale = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? w : 1;
      rotate(target + (dx * scale * view) / w);
    }
    function move(e: PointerEvent) {
      if (drag?.id === e.pointerId) {
        rotate(drag.start + ((drag.x - e.clientX) * view) / w);
      }
      if (reduce.matches) return;
      mx = e.clientX;
      my = e.clientY;
    }
    function shoot(e: PointerEvent) {
      if (
        !e.isPrimary ||
        e.button !== 0 ||
        (e.target as Element).closest(blocked)
      )
        return;
      drag = { id: e.pointerId, x: e.clientX, start: target };
      burstYaw = yaw;
      bx = e.clientX;
      by = e.clientY;
      burst = performance.now();
      move(e);
    }
    function release() {
      drag = null;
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
    const stopBorders = watchBorders(reduce);
    observer.observe(document.body);
    resize();
    progress();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', shoot);
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    window.addEventListener('blur', release);
    window.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('scroll', progress, { passive: true });
    reduce.addEventListener('change', resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', shoot);
      window.removeEventListener('pointerup', release);
      window.removeEventListener('pointercancel', release);
      window.removeEventListener('blur', release);
      window.removeEventListener('wheel', wheel);
      stopBorders();
      observer.disconnect();
      window.removeEventListener('scroll', progress);
      reduce.removeEventListener('change', resize);
    };
  }, []);
  return (
    <>
      <div aria-hidden="true" className="scroll-comet" />
      <canvas ref={sky} className="sky" aria-hidden="true" />
    </>
  );
}
