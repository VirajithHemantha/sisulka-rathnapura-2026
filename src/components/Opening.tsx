import { useEffect, useState } from 'react';

type Phase = 'closed' | 'opening' | 'done';

/** Lines printed inside the cover, under the headline */
const INSIDE = ['අනාගතය', 'බලාපොරොත්තු', 'ජයග්‍රහණ', 'තීරණ', 'සිහින සැබෑවන', 'කාලය', 'උදා වුනා...'];

/** The red envelope from the institute's printed cover, with the green card inside. */
export function Opening({ name, onOpen }: { name: string; onOpen: () => void }) {
  const [phase, setPhase] = useState<Phase>('closed');

  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', phase !== 'done');
  }, [phase]);

  const open = () => {
    if (phase !== 'closed') return;
    window.scrollTo(0, 0);
    setPhase('opening');
    onOpen();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => setPhase('done'), reduced ? 300 : 1250);
  };

  if (phase === 'done') return null;

  return (
    <section className={`opening is-${phase}`} aria-label="ආරාධනාව">
      <div className="opening-card stripes">
        <h1 className="opening-title">
          <span>සුබ</span> <span>ආරංචියක්!</span>
        </h1>
        <p className="opening-inside">{INSIDE.map((t) => <span key={t}>{t}</span>)}</p>
      </div>

      <div className="opening-front">
        <svg className="opening-paper" viewBox="0 0 900 820" aria-hidden="true">
          <defs>
            {/* Back of the paper: dark where it leaves the fold, a round red belly, then light catching the corner */}
            <linearGradient id="foldL" gradientUnits="userSpaceOnUse" x1="262" y1="400" x2="8" y2="620">
              <stop offset="0" stopColor="#4d0006" />
              <stop offset=".16" stopColor="#8f0612" />
              <stop offset=".38" stopColor="#e3101f" />
              <stop offset=".52" stopColor="#f3202c" />
              <stop offset=".74" stopColor="#f4727b" />
              <stop offset="1" stopColor="#f9a3a9" />
            </linearGradient>
            <linearGradient id="foldTop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5a0008" stopOpacity=".95" />
              <stop offset=".55" stopColor="#7a0510" stopOpacity=".25" />
              <stop offset=".8" stopColor="#7a0510" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="foldEdge" gradientUnits="userSpaceOnUse" x1="60" y1="60" x2="120" y2="780">
              <stop offset="0" stopColor="#c81522" />
              <stop offset=".45" stopColor="#f4716f" />
              <stop offset="1" stopColor="#f88f8d" />
            </linearGradient>
            <linearGradient id="foldShine" gradientUnits="userSpaceOnUse" x1="40" y1="250" x2="330" y2="780">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset=".5" stopColor="#fff" stopOpacity=".95" />
              <stop offset="1" stopColor="#fff" stopOpacity=".1" />
            </linearGradient>
            <radialGradient id="foldShade" gradientUnits="userSpaceOnUse" cx="450" cy="430" r="640">
              <stop offset=".4" stopColor="#6b0008" stopOpacity=".82" />
              <stop offset=".72" stopColor="#6b0008" stopOpacity=".26" />
              <stop offset="1" stopColor="#6b0008" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path d="M-3000-20H0L450 820L900-20H3900V4000H-3000Z" fill="#ed1024" />
          <path d="M-3000-20H0L450 820L900-20H3900V4000H-3000Z" fill="url(#foldShade)" />
          {[undefined, 'translate(900 0) scale(-1 1)'].map((t, i) => (
            <g key={i} transform={t} className="fold">
              <path d="M0-20L450 820Q318 702-14 688Q76 330 0-20Z" fill="url(#foldEdge)" />
              <path d="M2 6L443 809Q306 688 10 672Q92 330 2 6Z" fill="url(#foldL)" />
              <path d="M2 6L443 809Q306 688 10 672Q92 330 2 6Z" fill="url(#foldTop)" />
              <path d="M58 250Q58 470 14 668Q220 678 372 765" fill="none" stroke="url(#foldShine)" strokeWidth="6" />
            </g>
          ))}
        </svg>
        <div className="grain" />

        <div className="opening-address">
          <div className="label">
            <i className="tape tape-a" />
            <i className="tape tape-b" />
            {name && (
              <p className="label-name">
                <small lang="en">To.</small>
                <span>ආදරණීය {name},</span>
              </p>
            )}
            <p className="label-line">ඔබේ අනාගතයට සුබ ඇරඹුමක්.</p>
          </div>
          <button type="button" className="btn btn-gold" onClick={open}>
            ආරාධනාව බලන්න
          </button>
          <img className="opening-logo" src="/images/logo-white.webp" width="900" height="465" alt="සිසුල්කා රත්නපුර" />
        </div>
      </div>
    </section>
  );
}
