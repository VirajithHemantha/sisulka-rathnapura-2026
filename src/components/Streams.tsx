import { useState } from 'react';
import { STREAMS, type Stream } from '../data/streams';
import { CONTACT, whatsappLink } from '../data/site';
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
      </div>
      <ul>
        {STREAMS.map((x) => <Pathway key={x.id} stream={x} onOpen={(from) => setActive({ stream: x, from })} />)}
      </ul>
      {active && s && (
        <PosterDialog title={s.name} subtitle={s.english} posters={s.posters} from={active.from} onClose={() => setActive(null)}>
          {s.inquiry && (
            <div className="inquiry">
              <p>{s.name} අංශයේ විෂයන් සහ ගුරුවරුන් පිළිබඳ විස්තර සඳහා අප අමතන්න.</p>
              <a className="btn btn-green" href={whatsappLink(`2029 උසස් පෙළ ${s.name} (${s.english}) අංශය පිළිබඳ විස්තර දැනගැනීමට කැමතියි.`)} target="_blank" rel="noreferrer">WhatsApp පණිවිඩයක්</a>
              <a className="btn btn-line" href={`tel:${CONTACT.phones[0].tel}`}>{CONTACT.phones[0].label}</a>
            </div>
          )}
        </PosterDialog>
      )}
    </section>
  );
}
