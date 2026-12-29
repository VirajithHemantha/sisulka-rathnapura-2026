import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import type { Poster } from '../data/posters';

interface Props {
  title: string;
  subtitle?: string;
  posters: Poster[];
  /** Where the tapped poster was on the page; the viewer grows out of it */
  from?: DOMRect;
  onClose: () => void;
  /** Shown with the posters */
  children?: ReactNode;
}

const TAP_ZOOM = 2.6;
const MAX_ZOOM = 4.5;

/** Full-screen poster viewer: tap to enlarge, pinch to zoom, drag to read. */
export function PosterDialog({ title, subtitle, posters, from, onClose, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<{ i: number; z: number } | null>(null);
  const live = useRef(zoom);
  live.current = zoom;

  useLayoutEffect(() => {
    const d = dialog.current;
    if (d && !d.open) {
      if (d.showModal) d.showModal();
      else d.setAttribute('open', '');
    }
    document.documentElement.classList.add('is-locked');
    const first = stage.current?.querySelector<HTMLElement>('.poster');
    if (first && from && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const to = first.getBoundingClientRect();
      first.animate(
        [{ transformOrigin: '0 0', transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})` }, { transformOrigin: '0 0', transform: 'none' }],
        { duration: 560, easing: 'cubic-bezier(.2,.75,.2,1)' },
      );
    }
    return () => document.documentElement.classList.remove('is-locked');
  }, [from]);

  /** Resize one poster while keeping the point under (x, y) still. */
  const zoomTo = (i: number, z: number, x: number, y: number) => {
    const s = stage.current;
    const el = s?.querySelectorAll<HTMLElement>('.poster')[i];
    if (!s || !el) return;
    const a = el.getBoundingClientRect();
    const u = (x - a.left) / a.width;
    const v = (y - a.top) / a.height;
    el.style.setProperty('--z', String(z));
    const b = el.getBoundingClientRect();
    s.scrollLeft += b.left + u * b.width - x;
    s.scrollTop += b.top + v * b.height - y;
  };

  const toggle = (e: MouseEvent<HTMLElement>, i: number) => {
    const r = stage.current!.getBoundingClientRect();
    // Keyboard and toolbar activation have no position: aim at the centre.
    const onPoster = e.currentTarget.classList.contains('poster') && e.detail > 0;
    const [x, y] = onPoster ? [e.clientX, e.clientY] : [r.left + r.width / 2, r.top + r.height / 2];
    const target = zoom ? zoom.i : i;
    zoomTo(target, zoom ? 1 : TAP_ZOOM, x, y);
    setZoom(zoom ? null : { i, z: TAP_ZOOM });
  };

  useEffect(() => {
    const s = stage.current;
    if (!s) return;
    let pinch: { i: number; d: number; z: number } | null = null;
    const dist = (t: TouchList) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    const start = (e: TouchEvent) => {
      if (e.touches.length !== 2) return;
      const hit = (e.touches[0].target as Element).closest('.poster');
      const i = hit ? [...s.querySelectorAll('.poster')].indexOf(hit) : 0;
      pinch = { i, d: dist(e.touches), z: live.current?.i === i ? live.current.z : 1 };
    };
    const move = (e: TouchEvent) => {
      if (!pinch || e.touches.length !== 2) return;
      e.preventDefault();
      const z = Math.min(MAX_ZOOM, Math.max(1, (pinch.z * dist(e.touches)) / pinch.d));
      zoomTo(pinch.i, z, (e.touches[0].clientX + e.touches[1].clientX) / 2, (e.touches[0].clientY + e.touches[1].clientY) / 2);
      live.current = { i: pinch.i, z };
    };
    const end = () => {
      if (!pinch) return;
      const now = live.current;
      if (now && now.z < 1.05) s.querySelectorAll<HTMLElement>('.poster')[now.i]?.style.setProperty('--z', '1');
      setZoom(now && now.z >= 1.05 ? { ...now } : null);
      pinch = null;
    };
    s.addEventListener('touchstart', start, { passive: true });
    s.addEventListener('touchmove', move, { passive: false });
    s.addEventListener('touchend', end);
    s.addEventListener('touchcancel', end);
    return () => {
      s.removeEventListener('touchstart', start);
      s.removeEventListener('touchmove', move);
      s.removeEventListener('touchend', end);
      s.removeEventListener('touchcancel', end);
    };
  }, []);

  const many = posters.length > 1 || Boolean(children);

  return (
    <dialog ref={dialog} className="viewer" onClose={onClose} aria-label={title}>
      <header className="viewer-bar">
        <p>
          <strong>{title}</strong>
          {subtitle && <span>{subtitle}</span>}
        </p>
        {(zoom || !many) && (
          <button type="button" className="viewer-zoom" onClick={(e) => toggle(e, 0)}>
            {zoom ? 'කුඩා කරන්න' : 'විශාල කරන්න'}
          </button>
        )}
        <button type="button" className="viewer-close" onClick={() => (dialog.current?.close ? dialog.current.close() : onClose())} aria-label="වසන්න">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg>
        </button>
      </header>
      <div className={`viewer-stage${many ? ' is-many' : ''}${zoom ? ' is-zoomed' : ''}`} ref={stage}>
        {posters.map((p, i) => (
          <button key={p.src} type="button" className="poster" onClick={(e) => toggle(e, i)} aria-label={`${p.alt} – ${zoom?.i === i ? 'කුඩා කරන්න' : 'විශාල කරන්න'}`} style={{ aspectRatio: `${p.width} / ${p.height}`, backgroundImage: `url(${p.thumb})`, '--ratio': p.width / p.height } as CSSProperties}>
            <img src={p.src} width={p.width} height={p.height} alt="" loading={i ? 'lazy' : 'eager'} />
          </button>
        ))}
        {children}
      </div>
    </dialog>
  );
}
