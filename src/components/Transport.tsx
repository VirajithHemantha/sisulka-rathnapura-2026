import { useState } from 'react';
import type { Poster } from '../data/posters';
import { REGIONS, TRANSPORT_GALLERY, TRANSPORT_NOTES, TRANSPORT_POSTER } from '../data/transport';
import { box, Edge } from './Obj';
import { PosterDialog } from './PosterDialog';
import { PosterRail } from './PosterRail';

const formatPhone = (p: string) => `${p.slice(0, 3)} ${p.slice(3, 6)} ${p.slice(6)}`;

export function Transport() {
  const [region, setRegion] = useState(REGIONS[0]);
  const [active, setActive] = useState<{ poster: Poster; from: DOMRect } | null>(null);

  return (
    <section className="transport">
      <Edge shape="arc" />
      <div className="valley" data-valley data-live>
        <div className="valley-sun" aria-hidden="true" />
        <div className="valley-head">
          <h2 className="valley-title">
            <span className="v-line">දැන් බස් රථ</span> <b><span data-count="18">18</span>ක්</b> <span className="v-line">නොමිලේ!</span>
          </h2>
          <p className="v-line">සිසුල්කා නොමිලේ ප්‍රවාහන සේවය</p>
        </div>
        <div className="valley-land" aria-hidden="true">
          {[1, 2, 3, 4].map((n) => (
            <img key={n} data-hill={n} src={`/scene/hill-${n}.webp`} width="2000" height="760" alt="" loading="lazy" decoding="async" />
          ))}
          <svg className="road" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 24Q50-24 100 24V100H0Z" fill="#2b3348" />
            <path d="M0 24Q50-24 100 24" fill="none" stroke="#f4e9cf" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            <path d="M0 58Q50 10 100 58" fill="none" stroke="#ffd51c" strokeWidth="4" strokeDasharray="26 20" vectorEffect="non-scaling-stroke" />
            <path d="M0 101Q50 66 100 101Z" fill="#0f4a2b" />
          </svg>
          <div className="bus" data-bus>
            <img src="/scene/bus.webp" {...box('bus')} alt="" loading="lazy" decoding="async" />
            <img className="wheel wheel-a" src="/scene/wheel.webp" width="150" height="150" alt="" loading="lazy" />
            <img className="wheel wheel-b" src="/scene/wheel.webp" width="150" height="150" alt="" loading="lazy" />
          </div>
          <img className="palms" data-hill="6" src="/scene/palms.webp" width="749" height="782" alt="" loading="lazy" />
        </div>
      </div>

      <div className="stops">
        <Edge shape="wave" />
        <div className="wrap">
          <div className="stop-list" role="tablist" aria-label="බස් රථ ප්‍රදේශ">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M0 50C8 10 16 10 25 50S42 90 50 50 67 10 75 50 92 90 100 50" /></svg>
            {REGIONS.map((r) => (
              <button key={r.name} type="button" role="tab" id={`tab-${r.name}`} aria-controls="stop-panel" aria-selected={r === region} onClick={() => setRegion(r)} data-stop>
                <i><img src="/scene/pin.webp" width="280" height="427" alt="" loading="lazy" /></i>
                <b>{r.name}</b>
              </button>
            ))}
          </div>
          <div className="timetable-board" role="tabpanel" id="stop-panel" aria-labelledby={`tab-${region.name}`} key={region.name}>
            <ul>
              {region.routes.map((r, i) => (
                <li key={r.from + r.phone} style={{ animationDelay: `${i * 60}ms` }}>
                  <span className="route-time"><small>පෙ.ව.</small> {r.time}</span>
                  <span className="route-from">{r.from}</span>
                  <a href={`tel:+94${r.phone.slice(1)}`} aria-label={`${r.from} බස් රථය අමතන්න ${formatPhone(r.phone)}`}>
                    <PhoneIcon />
                    {formatPhone(r.phone)}
                  </a>
                </li>
              ))}
            </ul>
            {region.note && <p>{region.note}</p>}
          </div>
          <div className="ride-notes">
            {TRANSPORT_NOTES.map((n) => <p key={n} data-rise>{n}</p>)}
            <button type="button" className="timetable" data-rise aria-haspopup="dialog" onClick={(e) => setActive({ poster: TRANSPORT_POSTER, from: (e.currentTarget.querySelector('img') as HTMLElement).getBoundingClientRect() })}>
              <img src={TRANSPORT_POSTER.thumb} width={TRANSPORT_POSTER.width} height={TRANSPORT_POSTER.height} alt="" loading="lazy" />
              <span>සම්පූර්ණ ප්‍රවාහන පෝස්ටරය බලන්න</span>
            </button>
          </div>
        </div>
        <PosterRail label="ප්‍රවාහන සේවා පෝස්ටර්" items={TRANSPORT_GALLERY.map((p) => ({ poster: p }))} onOpen={(poster, from) => setActive({ poster, from })} />
      </div>
      {active && <PosterDialog title="නොමිලේ ප්‍රවාහන සේවය" posters={[active.poster]} from={active.from} onClose={() => setActive(null)} />}
    </section>
  );
}

export const PhoneIcon = () => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6.6 3h3l1.6 4.6-2 1.6a13 13 0 0 0 5.6 5.6l1.6-2L21 14.4v3A3.4 3.4 0 0 1 17.4 21C9.8 20.6 3.4 14.2 3 6.6A3.4 3.4 0 0 1 6.6 3Z" />
  </svg>
);
