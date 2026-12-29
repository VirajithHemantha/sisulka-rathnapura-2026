import { useCallback, useEffect, useRef, useState } from 'react';

/** Soft instrumental. Browsers only allow sound after a tap, so call start() from a click. */
export function useMusic(src: string) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const start = useCallback(() => {
    if (!audio.current) {
      audio.current = new Audio(src);
      audio.current.loop = true;
      audio.current.volume = 0.55;
    }
    audio.current.play().then(() => setPlaying(true), () => setPlaying(false));
  }, [src]);

  const stop = useCallback(() => {
    audio.current?.pause();
    setPlaying(false);
  }, []);

  // Go quiet when the student leaves the page (a call, WhatsApp, another tab), and resume on return.
  useEffect(() => {
    if (!playing) return;
    const onChange = () => {
      if (document.hidden) audio.current?.pause();
      else audio.current?.play().catch(() => setPlaying(false));
    };
    document.addEventListener('visibilitychange', onChange);
    return () => document.removeEventListener('visibilitychange', onChange);
  }, [playing]);

  useEffect(() => () => audio.current?.pause(), []);

  return { playing, start, toggle: playing ? stop : start };
}
