import { ArrowDown, ArrowUpRight, Mail, Mouse } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { contact } from '@/data/contact';
import { hero } from '@/data/hero';
export default function Hero() {
  return (
    <section id="home">
      <div className="wrap stage">
        <div className="orbit" aria-hidden="true">
          <div className="planet">
            <i />
          </div>
          <b />
          <em />
        </div>
        <div className="intro">
          <div className="available">
            <i />
            Available for work
          </div>
          <h1>
            Hi, I’m
            <br />
            <span>{hero.name}</span>
          </h1>
          <p>
            I’m a <strong>computer science graduate</strong> based in Hyderabad,
            India. I’m looking for my first full-time software engineering role.
          </p>
          <div className="actions">
            <a className="btn primary" href="#work">
              Explore work <ArrowDown size={18} />
            </a>
            <a className="btn" href="#contact">
              Get in touch <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="socials">
            {contact.socials.map(({ label, href }) => (
              <a key={label} aria-label={label} href={href}>
                {label === 'Email' ? (
                  <Mail size={21} />
                ) : label === 'GitHub' ? (
                  <FaGithub />
                ) : (
                  <FaLinkedinIn />
                )}
              </a>
            ))}
          </div>
        </div>
        <a href="#about" className="scroll">
          <Mouse size={18} /> Scroll to explore
        </a>
      </div>
    </section>
  );
}
