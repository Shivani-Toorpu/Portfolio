'use client';
import { useRef, useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';
function transition(
  el: HTMLDialogElement,
  source: HTMLElement | null,
  closing = false
) {
  if (!source || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = source.getBoundingClientRect();
  if (!box.width) return;
  const dx = box.left + box.width / 2 - innerWidth / 2;
  const dy = box.top + box.height / 2 - innerHeight / 2;
  const scale = Math.min(
    0.85,
    box.width / el.offsetWidth,
    box.height / el.offsetHeight
  );
  return el.animate(
    [
      {
        transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + scale + ')',
        opacity: 0,
      },
      { transform: 'none', opacity: 1 },
    ],
    {
      duration: closing ? 210 : 390,
      easing: 'cubic-bezier(.2,.75,.22,1)',
      direction: closing ? 'reverse' : 'normal',
      fill: 'both',
    }
  );
}
export default function Dialog({
  title,
  source,
  close,
  children,
}: {
  title: string;
  source: HTMLElement | null;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const closing = useRef(false);
  function dismiss() {
    if (closing.current) return;
    closing.current = true;
    const exit = transition(ref.current!, source, true);
    if (exit) exit.onfinish = close;
    else close();
  }
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    const entry = transition(el, source);
    return () => {
      entry?.cancel();
      el.close();
    };
  }, [source]);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
      onClick={(e) => {
        if (e.target === ref.current) dismiss();
      }}
    >
      <div className="modal">
        <button className="close" onClick={dismiss} aria-label="Close">
          <X />
        </button>
        {children}
      </div>
    </dialog>
  );
}
