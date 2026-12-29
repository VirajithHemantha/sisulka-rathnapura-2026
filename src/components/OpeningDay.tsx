import { useEffect, useRef } from 'react';
import { EVENT } from '../data/site';
import { useCountdown } from '../hooks';
import { Edge, Obj, Words } from './Obj';

const stamp = new Date(EVENT.startsAt).toISOString().replace(/[-:]|\.\d{3}/g, '');
const GOOGLE_CALENDAR =
  'https://calendar.google.com/calendar/render?' +
  new URLSearchParams({ action: 'TEMPLATE', text: EVENT.title, dates: `${stamp}/${stamp}`, location: EVENT.venue, ctz: 'Asia/Colombo' });

export function OpeningDay() {
  return (
    <section className="day" data-live>
      <Edge shape="dip" />
      <div className="wrap day-grid">
        <h2 data-rise><Words text="නව පන්ති ආරම්භය" /></h2>
        <div className="cal-stage">
          <Obj name="stack" className="k-stack" depth={14} />
          <Obj name="cap" className="k-cap" depth={-28} float={8} />
          <div className="cal" data-cal>
            <div className="cal-sheets" aria-hidden="true"><i /><i /><i /></div>
            <div className="cal-page">
              <b>31</b>
              <span>බ්‍රහස්පතින්දා</span>
            </div>
            {[30, 29, 28, 27].map((n) => (
              <div key={n} className="cal-page cal-flip" aria-hidden="true"><b>{n}</b></div>
            ))}
            <div className="cal-top"><span>දෙසැම්බර්</span></div>
            <div className="cal-rings" aria-hidden="true">{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</div>
          </div>
          <Obj name="pencil" className="k-pencil" depth={-40} float={9} />
        </div>
        <div className="day-info">
          <p className="day-time">පෙ.ව. 8.30</p>
          <p className="day-place">සිසුල්කා – රත්නපුර</p>
          <Countdown />
          <div className="day-cal">
            <p>දින දර්ශනයට එක් කරන්න</p>
            <a className="btn btn-navy" href={GOOGLE_CALENDAR} target="_blank" rel="noreferrer" lang="en">Google Calendar</a>
            <a className="btn btn-line" href="/sisulka-2029.ics" lang="en">Apple / Outlook</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Countdown() {
  const c = useCountdown(EVENT.startsAt);
  if (c.started) return <p className="count-done">2029 උසස් පෙළ නව පන්ති ආරම්භ වී ඇත.</p>;
  const cells: [number, string][] = [
    [c.days, 'දින'],
    [c.hours, 'පැය'],
    [c.minutes, 'මිනිත්තු'],
    [c.seconds, 'තත්පර'],
  ];
  return (
    <div className="count" role="timer" aria-label={`ආරම්භයට ඉතිරි කාලය: දින ${c.days}, පැය ${c.hours}, මිනිත්තු ${c.minutes}`}>
      {cells.map(([n, label]) => (
        <div key={label} aria-hidden="true">
          <Flip value={String(n).padStart(2, '0')} />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

/** Split-flap card: the top half falls and the new number lands below. */
function Flip({ value }: { value: string }) {
  const last = useRef(value);
  const before = last.current;
  useEffect(() => {
    last.current = value;
  }, [value]);
  const changed = before !== value;
  return (
    <div className="flip">
      <b className="half top">{value}</b>
      <b className="half bottom">{changed ? before : value}</b>
      {changed && (
        <span key={value}>
          <b className="half top fall">{before}</b>
          <b className="half bottom land">{value}</b>
        </span>
      )}
    </div>
  );
}
