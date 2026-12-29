import { useEffect, useLayoutEffect, useRef, useState, type ComponentType } from 'react';
import { Opening } from './components/Opening';
import { Hero } from './components/Hero';
import { MusicButton } from './components/MusicButton';
import { ScrollCue } from './components/ScrollCue';
import { useMusic } from './useMusic';
import { getStudentName } from './studentName';

type InitMotion = typeof import('./motion').initMotion;
type Motion = ReturnType<InitMotion>;
interface Rest {
  Journey: ComponentType<{ name: string }>;
  /** Missing only if the animation file could not be downloaded; the page still reads complete */
  initMotion?: InitMotion;
}

/** Phone connections drop: try again a few times before giving up. */
const retry = <T,>(load: () => Promise<T>, left = 4): Promise<T> =>
  load().catch((e) => (left ? new Promise<void>((r) => setTimeout(r, 1200)).then(() => retry(load, left - 1)) : Promise.reject(e)));

/** Resolves once the envelope page has its lettering and logo. */
const envelopeReady = () => {
  const logo = document.querySelector<HTMLImageElement>('.opening-logo');
  const ready = Promise.all([document.fonts?.ready, logo?.decode().catch(() => undefined)]);
  return Promise.race([ready, new Promise((r) => setTimeout(r, 4000))]);
};

export default function App() {
  const [name] = useState(() => getStudentName());
  const [opened, setOpened] = useState(false);
  const [rest, setRest] = useState<Rest | null>(null);
  const music = useMusic('/audio/sisulka-theme.m4a');
  const main = useRef<HTMLElement>(null);
  const motion = useRef<Motion | null>(null);
  const isOpen = useRef(false);

  // The envelope comes first; the rest of the journey downloads behind it.
  useEffect(() => {
    let gone = false;
    envelopeReady()
      .then(() => Promise.all([retry(() => import('./components/Journey')), retry(() => import('./motion')).catch(() => undefined)]))
      .then(([j, m]) => {
        if (!gone) setRest({ Journey: j.default, initMotion: m?.initMotion });
      })
      .catch(() => undefined);
    return () => {
      gone = true;
    };
  }, []);

  useLayoutEffect(() => {
    if (!rest?.initMotion || !main.current) return;
    motion.current = rest.initMotion(main.current);
    if (isOpen.current) motion.current.playHero();
    return () => {
      motion.current?.destroy();
      motion.current = null;
    };
  }, [rest]);

  const open = () => {
    music.start();
    isOpen.current = true;
    setOpened(true);
    window.setTimeout(() => motion.current?.playHero(), 650);
  };

  return (
    <>
      <main ref={main} inert={!opened}>
        <Hero name={name} />
        {rest && <rest.Journey name={name} />}
      </main>
      <Opening name={name} onOpen={open} />
      {opened && <ScrollCue />}
      {opened && <MusicButton playing={music.playing} onToggle={music.toggle} />}
    </>
  );
}
