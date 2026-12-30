import { projects } from '@/data/projects';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { FaGithub } from 'react-icons/fa';
import type { CSSProperties } from 'react';

export default function Projects() {
  return (
    <section id="work">
      <h2>
        Selected work<span>.</span>
      </h2>
      {projects.map((p, i) => (
        <article
          className="project"
          key={p.repo}
          style={{ '--accent': p.accent } as CSSProperties}
        >
          <a
            className="preview"
            aria-label={'Open ' + p.title + ' demo'}
            href={p.live}
            target="_blank"
            rel="noopener"
          >
            <Image
              src={p.preview}
              alt={p.title + ' interface'}
              width={1280}
              height={800}
              sizes="(max-width:700px) 89vw, 43vw"
            />
          </a>
          <div>
            <small>0{i + 1} / 05</small>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <div className="tags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="links">
              <a href={p.live} target="_blank" rel="noopener">
                Live demo <ArrowUpRight size={17} />
              </a>
              <a
                href={'https://github.com/Shivani-Toorpu/' + p.repo}
                target="_blank"
                rel="noopener"
              >
                <FaGithub /> GitHub
              </a>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
