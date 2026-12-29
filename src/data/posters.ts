export interface Poster {
  /** Full-size image, opened when the student taps the poster */
  src: string;
  /** Smaller copy shown on the page */
  thumb: string;
  width: number;
  height: number;
  alt: string;
}

/** Files: static/posters/<file>.webp (full size) and static/posters/thumb/<file>.webp (about 800px wide) */
export const poster = (file: string, width: number, height: number, alt: string): Poster => ({
  src: `/posters/${file}.webp`,
  thumb: `/posters/thumb/${file}.webp`,
  width,
  height,
  alt,
});
