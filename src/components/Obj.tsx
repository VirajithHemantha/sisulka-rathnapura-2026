import type { CSSProperties } from 'react';

/** Sizes of the rendered 3D objects in static/scene/ */
const SIZE = {
  year: [840, 1091], cap: [560, 408], book: [640, 321], 'book-top': [560, 459], pencil: [420, 499], 'pencil-top': [260, 652], stack: [600, 445],
  'sheet-a': [300, 395], 'sheet-b': [300, 454], coins: [520, 312], calculator: [360, 522], microscope: [460, 715], gear: [380, 380], robot: [520, 635],
  chip: [400, 303], quill: [360, 436], brush: [320, 480], compass: [300, 587], flask: [280, 410], pin: [280, 427], sprig: [360, 648], wheel: [150, 150], bus: [1100, 391],
} as const;

interface Props {
  name: keyof typeof SIZE;
  className?: string;
  /** Parallax distance in px while the section scrolls past */
  depth?: number;
  /** Seconds of one gentle floating cycle; omit for objects that rest on something */
  float?: number;
  eager?: boolean;
}

export function Obj({ name, className = '', depth, float, eager }: Props) {
  const [w, h] = SIZE[name];
  return (
    <span className={`obj ${className}`} data-depth={depth} aria-hidden="true">
      <img className={float ? 'float' : undefined} style={float ? ({ '--t': `${float}s` } as CSSProperties) : undefined} src={`/scene/${name}.webp`} width={w} height={h} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </span>
  );
}

/** Splits on spaces only, so Sinhala letter shapes are never broken. */
export function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <span key={i}>
          <span className="w">{w}</span>{' '}
        </span>
      ))}
    </>
  );
}

/** Curved edge that carries one section's colour up over the previous one. */
export function Edge({ shape = 'arc' }: { shape?: 'arc' | 'wave' | 'dip' }) {
  const d = { arc: 'M0 100V60Q50-40 100 60V100Z', wave: 'M0 100V46C22-6 40 6 58 42S88 74 100 30V100Z', dip: 'M0 100V0Q50 110 100 0V100Z' }[shape];
  return (
    <svg className="edge" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={d} fill="currentColor" /></svg>
  );
}
