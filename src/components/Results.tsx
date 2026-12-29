import { useState } from 'react';
import { RESULTS, type Result } from '../data/results';
import { Edge, Words } from './Obj';
import { PosterDialog } from './PosterDialog';
import { PosterRail } from './PosterRail';

export function Results() {
  const [active, setActive] = useState<{ result: Result; from: DOMRect } | null>(null);
  return (
    <section className="results">
      <Edge shape="dip" />
      <div className="results-light" aria-hidden="true"><i /><i /><i /></div>
      <div className="wrap">
        <h2 data-rise><Words text="සිසුල්කා ජයග්‍රහණ" /></h2>
        <p className="results-lead" data-rise>රත්නපුර දිස්ත්‍රික්කයේ ඉහළම ස්ථාන දිනූ අපේ සිසුන්.</p>
      </div>
      <PosterRail
        label="ප්‍රතිඵල පෝස්ටර්"
        items={RESULTS}
        onOpen={(p, from) => {
          const result = RESULTS.find((r) => r.poster === p);
          if (result) setActive({ result, from });
        }}
      />
      {active && <PosterDialog title={active.result.year} subtitle={active.result.caption} posters={[active.result.poster]} from={active.from} onClose={() => setActive(null)} />}
    </section>
  );
}
