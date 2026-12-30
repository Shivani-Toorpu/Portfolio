'use client';
import { useId, useState } from 'react';
import { Award, ChevronDown, ArrowUpRight } from 'lucide-react';

export default function Credential({
  title,
  issuer,
  description,
  href,
}: {
  title: string;
  issuer: string;
  description: string;
  href: string;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <li
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (
          e.pointerType === 'mouse' &&
          !e.currentTarget.matches(':focus-within')
        )
          setOpen(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false);
          e.currentTarget.querySelector('button')?.focus();
        }
      }}
    >
      <button
        type="button"
        aria-controls={id}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <Award aria-hidden="true" />
        <span>
          {title}
          <span className="issuer">{issuer}</span>
        </span>
        <ChevronDown aria-hidden="true" />
      </button>
      <div id={id} className="credential-info" inert={!open}>
        <div>
          <p>{description}</p>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={'View credential for ' + title}
          >
            View credential <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </li>
  );
}
