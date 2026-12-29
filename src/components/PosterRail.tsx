import { useRef } from 'react';
import type { Poster } from '../data/posters';

interface Item {
  poster: Poster;
  year?: string;
  caption?: string;
}

/** A row of official posters to swipe through; tapping one opens it full size. */
export function PosterRail({ label, items, onOpen }: { label: string; items: Item[]; onOpen: (p: Poster, from: DOMRect) => void }) {
  const list = useRef<HTMLUListElement>(null);
  const move = (dir: 1 | -1) => {
    const ul = list.current;
    const card = ul?.querySelector('li');
    if (!ul || !card) return;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    ul.scrollBy({ left: dir * (card.offsetWidth + 18), behavior: smooth ? 'smooth' : 'auto' });
  };
  return (
    <div className="rail">
      <ul ref={list} aria-label={label}>
        {items.map(({ poster, year, caption }) => (
          <li key={poster.src} data-rise>
            <button type="button" onClick={(e) => onOpen(poster, (e.currentTarget.querySelector('img') as HTMLElement).getBoundingClientRect())} aria-haspopup="dialog">
              <span className="rail-frame">
                <img src={poster.thumb} width={poster.width} height={poster.height} alt={poster.alt} loading="lazy" decoding="async" />
              </span>
              {year && <span className="rail-year">{year}</span>}
              {caption && <span className="rail-caption">{caption}</span>}
            </button>
          </li>
        ))}
      </ul>
      <div className="wrap rail-nav">
        <button type="button" onClick={() => move(-1)} aria-label="පෙර පෝස්ටරය">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
        </button>
        <button type="button" onClick={() => move(1)} aria-label="ඊළඟ පෝස්ටරය">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
        </button>
      </div>
    </div>
  );
}
