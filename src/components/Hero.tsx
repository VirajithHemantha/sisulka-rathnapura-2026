import { Obj, Words } from './Obj';

export function Hero({ name }: { name: string }) {
  return (
    <section className="hero" data-live>
      <div className="hero-light" aria-hidden="true"><i /><i /></div>
      <div className="dust" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} />)}</div>
      <img className="hero-logo" src="/images/logo-light.webp" width="900" height="465" alt="සිසුල්කා රත්නපුර – Sisulka Institute of Higher Education" />
      <div className="hero-stage" aria-hidden="true">
        <span className="sym sym-1" data-depth="-30">∫</span>
        <span className="sym sym-2" data-depth="-46">π</span>
        <span className="sym sym-3" data-depth="-22">√x</span>
        <span className="sym sym-4" data-depth="-38">Σ</span>
        <Obj name="sheet-a" className="h-sheet-a" depth={-70} float={9} eager />
        <Obj name="sheet-b" className="h-sheet-b" depth={-50} float={11} eager />
        <Obj name="compass" className="h-compass" depth={-34} float={10} eager />
        <Obj name="stack" className="h-stack" depth={16} eager />
        <Obj name="year" className="h-year" eager />
        <Obj name="cap" className="h-cap" depth={-18} float={7} eager />
        <Obj name="book" className="h-book" depth={30} eager />
        <Obj name="pencil" className="h-pencil" depth={-60} float={8} eager />
      </div>
      <div className="hero-text">
        {name && <p className="hero-name"><Words text={`ආදරණීය ${name},`} /></p>}
        <h1><Words text="2029 උසස් පෙළ" /></h1>
        <p className="hero-lead"><Words text="අනාගතය දිනන ඔබේ ගමන මෙතැනින් අරඹන්න." /></p>
        <p className="hero-date"><b>දෙසැම්බර් 31</b><i /><b>පෙ.ව. 8.30</b></p>
        <p className="hero-place">සිසුල්කා – රත්නපුර</p>
      </div>
    </section>
  );
}
