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
  '.btn',
  '.switch',
  '.posters button',
].join(',');

const svgNS = 'http://www.w3.org/2000/svg';

export function watchBorders(reduce: MediaQueryList) {
  const track = document.createElementNS(svgNS, 'svg');
  track.classList.add('border-track');
  track.setAttribute('aria-hidden', 'true');
  const gradient = document.createElementNS(svgNS, 'linearGradient');
  gradient.id = 'border-trail';
  gradient.setAttribute('gradientUnits', 'userSpaceOnUse');
  for (const [offset, color, opacity] of [
    ['0%', '#bca4ff', '0'],
    ['55%', '#bca4ff', '0.65'],
    ['100%', '#ffffff', '1'],
  ]) {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    stop.setAttribute('stop-opacity', opacity);
    gradient.append(stop);
  }
  const outline = document.createElementNS(svgNS, 'rect');
  outline.setAttribute('width', '100%');
  outline.setAttribute('height', '100%');
  outline.setAttribute('fill', 'none');
  outline.setAttribute('stroke', 'url(#border-trail)');
  outline.setAttribute('stroke-width', '1.45');
  outline.setAttribute('stroke-linecap', 'round');
  track.append(gradient, outline);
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
    const accent = style.getPropertyValue('--accent').trim() || '#bca4ff';
    gradient.children[1].setAttribute('stop-color', accent);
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
    outline.style.rx = radius;
    outline.style.ry = radius;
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

    const duration = Math.min(2200, 650 + length * 0.55);
    const began = performance.now();
    function follow(now: number) {
      const t = Math.min(1, (now - began) / duration);
      if (!target?.isConnected || t === 1) return stop();
      const bounds = target.getBoundingClientRect();
      const left = bounds.left + (bounds.width - width) / 2;
      const top = bounds.top + (bounds.height - height) / 2;
      track.style.transform =
        'translate(' + left + 'px,' + top + 'px) rotate(' + angle + 'rad)';
      // Follow the rounded perimeter for one lap, then let the tail catch up.
      const trail = Math.min(170, length * 0.2);
      const travel = (length + trail) * (t - Math.sin(t * 2 * Math.PI) * 0.075);
      const head = Math.min(length, travel);
      const end = Math.max(0, travel - trail);
      const from = outline.getPointAtLength((start + end) % length);
      const to = outline.getPointAtLength((start + head) % length);
      gradient.setAttribute('x1', String(from.x));
      gradient.setAttribute('y1', String(from.y));
      gradient.setAttribute('x2', String(to.x));
      gradient.setAttribute('y2', String(to.y));
      const visible = head - end;
      outline.style.strokeDasharray = visible + ' ' + (length - visible);
      outline.style.strokeDashoffset = String(-start - end);
      track.style.opacity = String(Math.min(1, visible / 16));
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
