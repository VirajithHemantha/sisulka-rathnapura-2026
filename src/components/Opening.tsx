import { useEffect, useState } from 'react';

type Phase = 'closed' | 'opening' | 'done';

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
      </div>

      <div className="opening-front">
        <svg className="opening-paper" viewBox="0 0 900 820" aria-hidden="true">
          <defs>
            <linearGradient id="foldL" gradientUnits="userSpaceOnUse" x1="265" y1="345" x2="20" y2="600">
              <stop offset="0" stopColor="#6d0009" />
              <stop offset=".3" stopColor="#c60a1b" />
              <stop offset=".55" stopColor="#ed1024" />
              <stop offset=".8" stopColor="#f76472" />
              <stop offset="1" stopColor="#fba6ad" />
            </linearGradient>
            <linearGradient id="foldEdge" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f7606d" />
              <stop offset="1" stopColor="#ffd3d6" />
            </linearGradient>
            <radialGradient id="foldShade" gradientUnits="userSpaceOnUse" cx="450" cy="420" r="640">
              <stop offset=".35" stopColor="#6b0008" stopOpacity=".75" />
              <stop offset="1" stopColor="#6b0008" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path d="M-3000-20H0L450 820L900-20H3900V4000H-3000Z" fill="#ed1024" />
          <path d="M-3000-20H0L450 820L900-20H3900V4000H-3000Z" fill="url(#foldShade)" />
          {[undefined, 'translate(900 0) scale(-1 1)'].map((t, i) => (
            <g key={i} transform={t} className="fold">
              <path d="M0-20L450 820Q290 690 6 676Q86 330 0-20Z" fill="url(#foldL)" stroke="url(#foldEdge)" strokeWidth="7" strokeLinejoin="round" />
              <path d="M0-20L450 820" stroke="#4a0006" strokeOpacity=".55" strokeWidth="3" />
            </g>
          ))}
        </svg>
        <div className="grain" />

        <div className="opening-address">
          <div className="label">
            <i className="tape tape-a" />
            <i className="tape tape-b" />
            {name && <p className="label-name">ආදරණීය {name},</p>}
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
