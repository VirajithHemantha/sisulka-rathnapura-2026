import { useEffect, useRef, useState } from 'react';
import { Opening } from './components/Opening';
import { Hero } from './components/Hero';
import { Message } from './components/Message';
import { Streams } from './components/Streams';
import { Results } from './components/Results';
import { Transport } from './components/Transport';
import { OpeningDay } from './components/OpeningDay';
import { Contact } from './components/Contact';
import { Closing } from './components/Closing';
import { MusicButton } from './components/MusicButton';
import { useMusic } from './useMusic';
import { getStudentName } from './studentName';

type Motion = ReturnType<typeof import('./motion').initMotion>;

export default function App() {
  const [name] = useState(() => getStudentName());
  const [opened, setOpened] = useState(false);
  const music = useMusic('/audio/sisulka-theme.m4a');
  const main = useRef<HTMLElement>(null);
  const motion = useRef<Motion | null>(null);
  const isOpen = useRef(false);

  // Motion loads behind the envelope, so the first page stays fast.
  useEffect(() => {
    let gone = false;
    Promise.all([import('./motion'), document.fonts?.ready])
      .then(([m]) => {
        if (gone || !main.current) return;
        motion.current = m.initMotion(main.current);
        if (isOpen.current) motion.current.playHero();
      })
      .catch(() => undefined);
    return () => {
      gone = true;
      motion.current?.destroy();
      motion.current = null;
    };
  }, []);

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
        <Message name={name} />
        <Streams />
        <Results />
        <Transport />
        <OpeningDay />
        <Contact />
        <Closing />
      </main>
      <Opening name={name} onOpen={open} />
      {opened && <MusicButton playing={music.playing} onToggle={music.toggle} />}
    </>
  );
}
