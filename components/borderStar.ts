const surfaces = [
  'article',
  '.paper',
  '.activity',
  '.metrics > div',
  '.kit',
  '.bento > *',
  '.available',
  '.tags span',
  '#contact form',
  'input',
  'textarea',
  'a',
  'button:not(.preview)',
  'summary',
].join(',');

const svgNS = 'http://www.w3.org/2000/svg';

// Two sparks split at the entry point and meet on the opposite border.
export function watchBorders(reduce: MediaQueryList) {
  const track = document.createElementNS(svgNS, 'svg');
  track.classList.add('border-track');
  track.setAttribute('aria-hidden', 'true');
  const sparks = [1, -1].map((direction) => {
    const tail = document.createElementNS(svgNS, 'rect');
    tail.setAttribute('width', '100%');
    tail.setAttribute('height', '100%');
    tail.setAttribute('fill', 'none');
    tail.setAttribute('stroke', direction === 1 ? '#a4eaff' : '#d0adff');
    tail.setAttribute('stroke-width', '1.5');
    tail.setAttribute('stroke-linecap', 'round');
    const star = document.createElementNS(svgNS, 'path');
    star.setAttribute('fill', 'white');
    star.setAttribute('d', 'M0 -7 Q1 -1 6 0 Q1 1 0 7 Q-1 1 -6 0 Q-1 -1 0 -7');
    track.append(tail, star);
    return { direction, tail, star };
  });
  const outline = sparks[0].tail;
  let frame = 0;

  function stop() {
    cancelAnimationFrame(frame);
    track.remove();
  }

  function enter(e: PointerEvent) {
    if (reduce.matches || e.pointerType === 'touch' || e.buttons) return;
    const target = (e.target as Element).closest<HTMLElement>(surfaces);
    if (
      !target ||
      (e.relatedTarget instanceof Node && target.contains(e.relatedTarget))
    )
      return;
    stop();

    const style = getComputedStyle(target);
    const poster = target.matches('.posters button');
    const matrix = new DOMMatrix(poster ? style.transform : undefined);
    const angle = Math.atan2(matrix.b, matrix.a);
    const r = target.getBoundingClientRect();
    const width = poster ? target.offsetWidth : r.width;
    const height = poster ? target.offsetHeight : r.height;
    if (!width || !height) return;
    track.style.width = width + 'px';
    track.style.height = height + 'px';
    const corner = style.borderTopLeftRadius;
    const radius = corner.endsWith('%')
      ? corner
      : Math.min(parseFloat(corner), width / 2, height / 2) + 'px';
    for (const { tail } of sparks) {
      tail.style.rx = radius;
      tail.style.ry = radius;
    }
    (target.closest('dialog') ?? document.body).append(track);
    const length = outline.getTotalLength();
    if (!length) return stop();

    // Map the pointer into the card's unrotated coordinate system.
    const dx = e.clientX - r.left - r.width / 2;
    const dy = e.clientY - r.top - r.height / 2;
    const x = width / 2 + dx * Math.cos(angle) + dy * Math.sin(angle);
    const y = height / 2 + dy * Math.cos(angle) - dx * Math.sin(angle);
    let start = 0;
    let best = Infinity;
    for (let i = 0; i < length; i += Math.max(4, length / 96)) {
      const point = outline.getPointAtLength(i);
      const distance = Math.hypot(point.x - x, point.y - y);
      if (distance < best) {
        start = i;
        best = distance;
      }
    }

    const duration = Math.min(1300, 550 + length * 0.36);
    const began = performance.now();
    function follow(now: number) {
      const t = Math.min(1, (now - began) / duration);
      if (!target?.isConnected || t === 1) return stop();
      const bounds = target.getBoundingClientRect();
      const left = bounds.left + (bounds.width - width) / 2;
      const top = bounds.top + (bounds.height - height) / 2;
      track.style.transform =
        'translate(' + left + 'px,' + top + 'px) rotate(' + angle + 'rad)';
      const progress = Math.min(1, t / 0.84);
      const fade = Math.min(1, (1 - t) / 0.16);
      const distance = length * 0.5 * (1 - (1 - progress) ** 1.35);
      const trail = Math.min(78, length * 0.11, distance) * fade;
      track.style.opacity = String(fade);
      for (const { direction, tail, star } of sparks) {
        const head = (length + start + direction * distance) % length;
        const point = outline.getPointAtLength(head);
        tail.style.strokeDasharray = trail + ' ' + (length - trail);
        tail.style.strokeDashoffset = String(
          (direction === 1 ? trail : 0) - head
        );
        const size = 0.75 + 0.65 * (1 - Math.min(1, Math.abs(t - 0.84) / 0.12));
        star.setAttribute(
          'transform',
          'translate(' + point.x + ' ' + point.y + ') scale(' + size + ')'
        );
      }
      frame = requestAnimationFrame(follow);
    }
    follow(began);
  }
  document.addEventListener('pointerover', enter);
  reduce.addEventListener('change', stop);
  return () => {
    document.removeEventListener('pointerover', enter);
    reduce.removeEventListener('change', stop);
    stop();
  };
}
