const surfaces = [
  'article',
  '.paper',
  '.activity',
  '.metrics > div',
  '.kit',
  '.credentials li',
  '.bento > *',
  '.available',
  '.tags span',
  '#contact form',
  'input',
  'textarea',
  'a',
  'button:not(.credentials button[aria-controls], .preview)',
  'summary',
].join(',');

// Track the live outline outside the component so overflow:hidden cannot cut the star in half.
export function watchBorders(reduce: MediaQueryList) {
  const track = document.createElement('div');
  track.className = 'border-track';
  track.setAttribute('aria-hidden', 'true');
  let frame = 0;
  let current: HTMLElement | null = null;

  function stop() {
    cancelAnimationFrame(frame);
    track.remove();
    current = null;
  }

  function enter(e: PointerEvent) {
    if (reduce.matches || e.pointerType === 'touch' || e.buttons) return;
    const target = (e.target as Element).closest<HTMLElement>(surfaces);
    if (!target || target === current) return;
    if (e.relatedTarget instanceof Node && target.contains(e.relatedTarget))
      return;
    stop();
    current = target;
    const style = getComputedStyle(target);
    track.style.borderRadius = style.borderRadius;
    const poster = target.matches('.posters button');
    const start = performance.now();
    const duration = Math.min(
      2200,
      780 + (target.offsetWidth + target.offsetHeight) * 1.3
    );
    track.style.setProperty('--lap', duration + 'ms');
    (target.closest('dialog') ?? document.body).append(track);

    function follow(now: number) {
      if (!current || !current.isConnected || now - start >= duration + 50) {
        stop();
        return;
      }
      const r = current.getBoundingClientRect();
      const width = poster ? current.offsetWidth : r.width;
      const height = poster ? current.offsetHeight : r.height;
      const angle = poster
        ? Math.atan2(
            new DOMMatrix(style.transform).b,
            new DOMMatrix(style.transform).a
          )
        : 0;
      track.style.width = width + 'px';
      track.style.height = height + 'px';
      track.style.transform =
        'translate3d(' +
        (r.left + (r.width - width) / 2) +
        'px,' +
        (r.top + (r.height - height) / 2) +
        'px,0) rotate(' +
        angle +
        'rad)';
      frame = requestAnimationFrame(follow);
    }
    follow(start);
  }
  document.addEventListener('pointerover', enter);
  reduce.addEventListener('change', stop);
  return () => {
    document.removeEventListener('pointerover', enter);
    reduce.removeEventListener('change', stop);
    stop();
  };
}
