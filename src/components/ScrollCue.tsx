import { useEffect, useState } from 'react';

/** Invites the student to scroll on from the hero; leaves as soon as they do. */
export function ScrollCue() {
  const [away, setAway] = useState(false);
  useEffect(() => {
    const onScroll = () => setAway(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const go = () => {
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const next = document.querySelector('.desk');
    if (next) window.scrollTo({ top: next.getBoundingClientRect().top + window.scrollY, behavior: smooth ? 'smooth' : 'auto' });
  };
  return (
    <div className={`cue${away ? ' is-away' : ''}`} inert={away}>
      <button type="button" onClick={go}>
        <span>පහළට යන්න</span>
        <svg viewBox="0 0 32 34" aria-hidden="true"><path d="m5 4 11 9L27 4" /><path d="m5 13 11 9 11-9" /><path d="m5 22 11 9 11-9" /></svg>
      </button>
    </div>
  );
}
