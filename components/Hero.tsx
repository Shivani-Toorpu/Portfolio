import { ArrowDown, ArrowUpRight, ChevronDown } from 'lucide-react';
import { contact } from '@/data/contact';
export default function Hero() {
  return (
    <section id="home">
      <div className="wrap stage">
        <div className="intro">
          <div className="available">
            <i />
            Open to entry-level roles
          </div>
          <h1>
            Hi, I’m <em>Shivani Toorpu.</em>
          </h1>
          <div className="pitch">I like figuring out how things work.</div>
          <p>
            I’m a computer science graduate from Hyderabad. I build web apps,
            APIs and tools that use AI.
          </p>
          <div className="actions">
            <a className="btn primary" href="#work">
              Explore work <ArrowDown size={17} />
            </a>
            <a
              className="btn"
              href="/resume.pdf"
              target="_blank"
              rel="noopener"
            >
              View résumé <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="socials">
            {contact.socials.map(({ href, label, icon: Icon }) => (
              <a key={label} href={href} aria-label={label}>
                <Icon />
              </a>
            ))}
          </div>
        </div>
        <a className="scroll" href="#about">
          Scroll to explore <ChevronDown size={16} />
        </a>
      </div>
    </section>
  );
}
