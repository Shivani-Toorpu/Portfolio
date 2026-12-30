'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navLinks } from '@/data/navLinks';
export default function Navbar() {
  const [open, toggle] = useState(false),
    [active, setActive] = useState('');
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const sections = [...navLinks, 'Contact'].map((n) =>
      document.getElementById(n.toLowerCase())!
    );
    function update() {
      const i = sections.findLastIndex(
        (el) => el.getBoundingClientRect().top < innerHeight * 0.36
      );
      setActive(navLinks[i] ?? '');
      header.current?.classList.toggle('compact', scrollY > 50);
      header.current?.style.setProperty(
        '--progress',
        String(
          scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight)
        )
      );
    }
    function keys(e: KeyboardEvent) {
      if (e.key === 'Escape') toggle(false);
    }
    function magnet(e: PointerEvent) {
      if (
        e.pointerType !== 'mouse' ||
        matchMedia('(prefers-reduced-motion: reduce)').matches
      )
        return;
      const el = (e.target as Element).closest<HTMLElement>('.btn');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.translate =
        (e.clientX - r.left - r.width / 2) * 0.09 +
        'px ' +
        (e.clientY - r.top - r.height / 2) * 0.16 +
        'px';
      el.onpointerleave = () => {
        el.style.translate = '';
      };
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('keydown', keys);
    window.addEventListener('pointermove', magnet);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('keydown', keys);
      window.removeEventListener('pointermove', magnet);
    };
  }, []);
  return (
    <header ref={header}>
      <div className="wrap bar">
        <a
          className="logo"
          href="#home"
          aria-label="Shivani Toorpu home"
          onClick={() => toggle(false)}
        >
          ST<span>✦</span>
        </a>
        <nav id="links" className={open ? 'open' : ''}>
          {navLinks.map((n) => (
            <a
              href={'#' + n.toLowerCase()}
              key={n}
              aria-current={active === n ? 'location' : undefined}
              onClick={() => toggle(false)}
            >
              {n}
            </a>
          ))}
        </nav>
        <div className="controls">
          <a
            className="btn resume"
            href="#contact"
            onClick={() => toggle(false)}
          >
            Let’s talk <ArrowUpRight size={16} />
          </a>
          <button
            className="menu"
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="links"
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
