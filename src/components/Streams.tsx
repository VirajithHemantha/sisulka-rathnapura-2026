import { useState } from 'react';
import { STREAMS, type Stream } from '../data/streams';
import { Edge, Words } from './Obj';
import { Pathway } from './Pathway';
import { PosterDialog } from './PosterDialog';

export function Streams() {
  const [active, setActive] = useState<{ stream: Stream; from: DOMRect } | null>(null);
  const s = active?.stream;
  return (
    <section className="paths">
      <div className="paths-head">
        <Edge shape="arc" />
        <h2 data-rise><Words text="ඔබේ අනාගතයට ගැළපෙන විෂය ධාරාව" /></h2>
        <nav aria-label="විෂය ධාරා">
          {STREAMS.map((x) => <a key={x.id} className={`to-${x.id}`} href={`#path-${x.id}`}>{x.name}</a>)}
        </nav>
        <p className="free" data-rise>
          <span>ආරම්භක සම්මන්ත්‍රණය</span>
          <strong>සම්පූර්ණයෙන් ම නොමිලේ</strong>
        </p>
      </div>
      <ul>
        {STREAMS.map((x) => <Pathway key={x.id} stream={x} onOpen={(from) => setActive({ stream: x, from })} />)}
      </ul>
      {active && s && (
        <PosterDialog title={s.name} subtitle={s.english} posters={s.posters} from={active.from} onClose={() => setActive(null)} />
      )}
    </section>
  );
}
