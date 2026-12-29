import { Edge, Obj, Words } from './Obj';

const MESSAGE = '2029 උසස් පෙළ නව පන්ති ආරම්භය\nදෙසැම්බර් 31 | පෙ.ව. 8.30\nසිසුල්කා – රත්නපුර';

/** Shares the general invitation: the student's own name is left out of the link. */
async function share() {
  const url = window.location.origin + '/';
  if (navigator.share) {
    try {
      await navigator.share({ title: 'සිසුල්කා ආරාධනාව', text: MESSAGE, url });
      return;
    } catch (e) {
      if ((e as DOMException).name === 'AbortError') return;
    }
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(`${MESSAGE}\n${url}`)}`, '_blank', 'noopener');
}

export function Closing() {
  return (
    <section className="closing" data-live>
      <Edge shape="arc" />
      <div className="closing-scene" aria-hidden="true">
        <div className="closing-beam" data-beam />
        <span className="sym c-sym-1">∫</span><span className="sym c-sym-2">π</span><span className="sym c-sym-3">Σ</span><span className="sym c-sym-4">√x</span>
        <div className="dust">{Array.from({ length: 14 }, (_, i) => <i key={i} />)}</div>
        <Obj name="cap" className="c-cap" float={7} />
        <div className="sprite openbook" data-openbook />
      </div>
      <div className="wrap closing-text">
        <h2 data-rise><Words text="ඔබේ සිහිනවලට පියාපත් දෙන්න..." /></h2>
        <p className="closing-lead" data-rise>සිසුල්කා සමඟ අනාගතය දිනන්න!</p>
        <p className="closing-wait" data-rise>දෙසැම්බර් 31 වනදා ඔබ එනතුරු අපි බලා සිටිමු!</p>
        <img className="closing-logo" data-rise src="/images/logo-light.webp" width="900" height="465" loading="lazy" alt="සිසුල්කා රත්නපුර" />
        <button type="button" className="gild gild-big" onClick={share}>ආරාධනාව බෙදාගන්න</button>
      </div>
      <p className="credit" lang="en">
        Design by <a href="https://www.invitemintsl.lk/" target="_blank" rel="noopener">InviteMint</a>
      </p>
    </section>
  );
}
