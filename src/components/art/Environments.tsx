import type { ComponentType } from 'react';
import type { StreamId } from '../../data/streams';
import { Obj } from '../Obj';

/** Colonnade, turning pages, quill and brush */
function Arts() {
  const arch = (x: number, w: number, h: number) => `M${x} 400V${400 - h + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V400Z`;
  return (
    <>
      <svg className="env-back" viewBox="0 0 600 400" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="a1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffdf8a" /><stop offset="1" stopColor="#e08a2c" /></linearGradient>
          <linearGradient id="a2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8f2438" /><stop offset=".5" stopColor="#5d0f22" /><stop offset="1" stopColor="#3b0715" /></linearGradient>
        </defs>
        <path d={`M0 0H600V400H0Z ${arch(-60, 150, 300)} ${arch(120, 360, 372)} ${arch(510, 150, 300)}`} fill="url(#a2)" fillRule="evenodd" />
        <path d={arch(120, 360, 372)} fill="none" stroke="#f0be58" strokeWidth="5" />
        <path d={arch(136, 328, 350)} fill="none" stroke="#f0be58" strokeOpacity=".5" strokeWidth="1.5" />
        {[-60, 510].map((x) => <path key={x} d={arch(x, 150, 300)} fill="none" stroke="#f0be58" strokeOpacity=".7" strokeWidth="3" />)}
        {[98, 502].map((x) => (
          <g key={x} fill="#7d1c30" stroke="#f0be58" strokeOpacity=".55">
            <path d={`M${x - 14} 190h28v210h-28Z`} />
            <path d={`M${x - 22} 176h44v14h-44Z`} fill="#e4ad48" stroke="none" />
            <path d={`M${x - 5} 196v204M${x + 5} 196v204`} strokeOpacity=".35" />
          </g>
        ))}
      </svg>
      <Obj name="quill" className="ar-quill" depth={-40} float={8} />
      <Obj name="brush" className="ar-brush" depth={-26} float={10} />
      <div className="sprite turn" data-turn />
    </>
  );
}

/** Rising golden graph over coins and a calculator */
function Commerce() {
  const bars = [70, 112, 96, 158, 190, 246];
  return (
    <>
      <svg className="env-back" viewBox="0 0 600 400" preserveAspectRatio="xMidYMax meet" data-graph>
        <defs>
          <linearGradient id="c1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9ae" /><stop offset=".5" stopColor="#d9a844" /><stop offset="1" stopColor="#7a5a1c" stopOpacity=".25" /></linearGradient>
        </defs>
        <path d="M40 90H560M40 160H560M40 230H560M40 300H560" stroke="#f3dfa6" strokeOpacity=".14" />
        {bars.map((h, i) => <rect key={i} className="bar" x={70 + i * 82} y={370 - h} width="46" height={h} rx="5" fill="url(#c1)" />)}
        <path className="trend" d="M60 286C130 262 150 222 208 230S300 190 350 160s90-10 128-62 40-46 62-58" fill="none" stroke="#fff6da" strokeWidth="5" strokeLinecap="round" pathLength="1" />
        <circle className="trend-dot" cx="540" cy="40" r="10" fill="#fff6da" stroke="#d9a844" strokeWidth="5" />
      </svg>
      <Obj name="calculator" className="co-calc" depth={-30} float={9} />
      <Obj name="coins" className="co-coins" depth={18} />
    </>
  );
}

/** Biology on one side, physics and geometry on the other */
function Science() {
  return (
    <>
      <svg className="env-back" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" fill="none">
        <g stroke="#fff" strokeOpacity=".32" strokeWidth="1.5">
          <ellipse cx="455" cy="190" rx="150" ry="52" transform="rotate(-24 455 190)" />
          <ellipse cx="455" cy="190" rx="150" ry="52" transform="rotate(36 455 190)" />
          <path d="M330 330H580M345 350V240M345 330q28-90 56 0t56 0 56 0 56 0" />
        </g>
        <g fill="#fff" fillOpacity=".78" fontFamily="Georgia, serif" fontStyle="italic" fontSize="25">
          <text x="425" y="44">E = mc²</text>
          <text x="352" y="92">F = ma</text>
          <text x="222" y="60">∫ f(x) dx</text>
        </g>
      </svg>
      <Obj name="sprig" className="sc-sprig" depth={-16} />
      <div className="sprite dna" />
      <Obj name="microscope" className="sc-scope" depth={12} />
      <div className="sprite solid" />
      <Obj name="flask" className="sc-flask" depth={24} />
      <Obj name="compass" className="sc-compass" depth={-30} float={9} />
    </>
  );
}

const TRACES = [
  'M0 70H96l34 34h92', 'M0 150H60l44 44h112', 'M0 262H120l30-30h70', 'M0 340H86l58-58h82',
  'M600 60H498l-38 38h-80', 'M600 142H540l-46 46H386', 'M600 250H470l-26-22h-62', 'M600 344H516l-62-62h-74', 'M300 0V96', 'M262 0v62l-20 20v24', 'M338 0v54l24 24v28', 'M300 400V292', 'M250 400v-76l14-14v-20', 'M350 400v-68l-16-16v-24',
];

/** Circuit board with travelling light, gears and a robot arm */
function Tech() {
  return (
    <>
      <svg className="env-back" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" fill="none">
        <g stroke="#2f7bff" strokeOpacity=".5" strokeWidth="2.5">{TRACES.map((d) => <path key={d} d={d} />)}</g>
        <g className="pulses" stroke="#9fe4ff" strokeWidth="4" strokeLinecap="round">
          {TRACES.map((d, i) => <path key={d} d={d} pathLength="100" style={{ animationDelay: `${-(i * 1.37) % 5}s` }} />)}
        </g>
        <g fill="#0b1736" stroke="#ffcf57" strokeWidth="2.5">{TRACES.map((d) => { const [x, y] = d.slice(1).split(/[HVv]/)[0].split(' ').map(Number); return <circle key={d} cx={Math.min(588, Math.max(12, x))} cy={Math.min(388, Math.max(12, y))} r="6" />; })}</g>
      </svg>
      <span className="gear-a"><Obj name="gear" /></span>
      <span className="gear-b"><Obj name="gear" /></span>
      <Obj name="robot" className="te-robot" depth={16} />
      <Obj name="chip" className="te-chip" depth={-22} float={8} />
    </>
  );
}

export const ENVIRONMENTS: Record<StreamId, ComponentType> = { arts: Arts, commerce: Commerce, science: Science, tech: Tech };
