'use client';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navLinks } from '@/data/navLinks';
import { hero } from '@/data/hero';
import { motion, MotionConfig } from 'motion/react';

export default function Navbar() {
  const [open, toggle] = useState(false);
  const [active, setActive] = useState('Home');
  useEffect(() => {
    const sections = navLinks.map((name) =>
      document.getElementById(name.toLowerCase())!
    );
    function update() {
      const i = sections.findLastIndex(
        (section) => section.getBoundingClientRect().top <= innerHeight * 0.35
      );
      setActive(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 3
          ? 'Contact'
          : navLinks[Math.max(i, 0)]
      );
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') toggle(false);
      }}
    >
      <div className="wrap bar">
        <a
          href="#home"
          aria-label="Shivani Toorpu home"
          className="logo"
          onClick={() => toggle(false)}
        >
          ST<span>.</span>
        </a>
        <MotionConfig reducedMotion="user">
          <nav id="links" className={open ? 'open' : ''}>
            {navLinks.map((name) => (
              <a
                key={name}
                onClick={() => toggle(false)}
                aria-current={active === name ? 'location' : undefined}
                href={'#' + name.toLowerCase()}
              >
                {name}
                {active === name && <motion.i layoutId="active" />}
              </a>
            ))}
          </nav>
        </MotionConfig>
        <a
          className="btn resume"
          href={hero.resume}
          target="_blank"
          rel="noopener"
          onClick={() => toggle(false)}
        >
          Résumé <ArrowUpRight size={17} />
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
    </header>
  );
}
