import type { Stream } from '../data/streams';
import { Edge } from './Obj';
import { ENVIRONMENTS } from './art/Environments';

/** One subject stream: its own illustrated world with the official poster at the centre. */
export function Pathway({ stream, onOpen }: { stream: Stream; onOpen: (from: DOMRect) => void }) {
  const [cover] = stream.posters;
  const Environment = ENVIRONMENTS[stream.id];
  return (
    <li className={`path path-${stream.id}`} id={`path-${stream.id}`} data-live>
      <Edge shape={stream.id === 'commerce' || stream.id === 'tech' ? 'wave' : 'arc'} />
      <div className="path-in">
        <div className="path-text">
          <h3>{stream.name}</h3>
          <p lang="en">{stream.english}</p>
        </div>
        <div className="path-env" aria-hidden="true"><Environment /></div>
        <button type="button" className="path-poster" aria-haspopup="dialog" onClick={(e) => onOpen((e.currentTarget.querySelector('img') as HTMLElement).getBoundingClientRect())}>
          <span className="path-frame">
            <img src={cover.thumb} width={cover.width} height={cover.height} alt={cover.alt} loading="lazy" decoding="async" />
          </span>
          {stream.caption && <span className="path-caption">{stream.caption}</span>}
          <span className="gild">වැඩි විස්තර බලන්න</span>
        </button>
      </div>
    </li>
  );
}
