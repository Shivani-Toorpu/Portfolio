'use client';
import { projects } from '@/data/projects';
import { ArrowUpRight, LayoutGrid, List, Expand, Shrink } from 'lucide-react';
import Image from 'next/image';
import { useState, type CSSProperties } from 'react';
import Dialog from './Dialog';
type Project = (typeof projects)[number];
function Links({ p }: { p: Project }) {
  return (
    <div className="links">
      <a href={p.live} target="_blank" rel="noopener">
        Live demo <ArrowUpRight size={15} />
      </a>
      <a
        href={'https://github.com/Shivani-Toorpu/' + p.repo}
        target="_blank"
        rel="noopener"
      >
        GitHub <ArrowUpRight size={15} />
      </a>
    </div>
  );
}
export default function Projects() {
  const [list, setList] = useState(false),
    [index, select] = useState<number | null>(null),
    [zoom, setZoom] = useState(false);
  const p = index === null ? null : projects[index];
  return (
    <section id="work">
      <small>02 / Selected work</small>
      <div className="workhead">
        <h2>
          Things I’ve <em>built.</em>
        </h2>
        <div className="switch">
          {[LayoutGrid, List].map((Icon, i) => (
            <button
              key={i}
              aria-label={i ? 'List view' : 'Grid view'}
              aria-pressed={list === Boolean(i)}
              onClick={() => setList(Boolean(i))}
            >
              <Icon size={18} />
            </button>
          ))}
        </div>
      </div>
      <div className={list ? 'worklist' : 'workgrid'}>
        {projects.map((project, i) => (
          <article
            id={project.repo}
            key={project.repo}
            style={{ '--accent': project.accent } as CSSProperties}
          >
            <button
              className="preview"
              aria-label={'View screenshot of ' + project.title}
              onClick={() => select(i)}
            >
              <Image
                src={project.preview}
                alt={project.title + ' interface'}
                width={1280}
                height={800}
                sizes="(max-width:700px) 90vw, 50vw"
              />
            </button>
            <div className="summary">
              <small>
                {i === 0 ? 'Featured · ' : ''}0{i + 1} / 05
              </small>
              <h3>{project.title}</h3>
              <p>{project.description.split('. ')[0].replace(/\.$/, '')}.</p>
              <div className="tags">
                {project.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <Links p={project} />
            </div>
          </article>
        ))}
      </div>
      {p && index !== null && (
        <Dialog
          title={p.title}
          close={() => {
            select(null);
            setZoom(false);
          }}
        >
          <div
            className="study"
            style={{ '--accent': p.accent } as CSSProperties}
          >
            <small>Project 0{index + 1} / 05</small>
            <h3>{p.title}</h3>
            <Links p={p} />
            <button className="zoom" onClick={() => setZoom(!zoom)}>
              {zoom ? <Shrink /> : <Expand />}
              {zoom ? 'Fit image' : 'Enlarge screenshot'}
            </button>
            <div className={zoom ? 'enlarged' : 'shot'}>
              <Image
                src={p.preview}
                alt={p.title + ' screenshot'}
                width={1440}
                height={900}
                unoptimized
              />
            </div>
          </div>
        </Dialog>
      )}
    </section>
  );
}
