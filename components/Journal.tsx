'use client';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight } from 'lucide-react';
import Dialog from './Dialog';

export default function Journal() {
  const [source, setSource] = useState<HTMLButtonElement | null>(null);
  return (
    <>
      <button
        type="button"
        className="diary-trigger"
        aria-label="Open journal"
        aria-haspopup="dialog"
        onClick={(e) => setSource(e.currentTarget)}
      >
        <span className="diary-cover">Journal</span>
        <ArrowUpRight aria-hidden="true" size={18} />
      </button>
      {source &&
        createPortal(
          <Dialog title="Journal" source={source} close={() => setSource(null)}>
            <div className="diary-spread">
              <div className="diary-cover" aria-hidden="true">
                Journal
              </div>
              <div className="diary-page">
                <p>
                  <span>
                    When my head feels like a browser with fifty tabs open,
                    sitting down with a pen is the only thing that actually
                    closes them.
                  </span>{' '}
                  <span>
                    My entries are just messy bullet points, half-finished
                    sentences, or me complaining about the exact same annoyance
                    for the third week in a row.
                  </span>{' '}
                  <span>
                    The biggest shift for me was realizing I don’t have to write
                    for a future audience.
                  </span>
                </p>
              </div>
            </div>
          </Dialog>,
          document.body
        )}
    </>
  );
}
