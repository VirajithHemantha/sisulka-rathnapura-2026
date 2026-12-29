import { CONTACT, MAPS_URL, SOCIAL, whatsappLink } from '../data/site';
import { Edge, Words } from './Obj';
import { PhoneIcon } from './Transport';

/** Towns served by the buses, placed by their real direction from Rathnapura. Not a street map. */
const TOWNS: [string, number, number, string][] = [
  ['රුවන්වැල්ල', 112, 34, 'M112 34C96 78 150 104 200 176'],
  ['අවිස්සාවේල්ල', 66, 92, 'M66 92c42 4 62 58 134 84'],
  ['අයගම', 92, 214, 'M92 214c32 14 66-4 108-38'],
  ['කලවාන', 176, 292, 'M176 292c-18-44 32-64 24-116'],
  ['බලංගොඩ', 334, 176, 'M334 176c-38-34-84 30-134 0'],
  ['ඇඹිලිපිටිය', 326, 288, 'M326 288c-14-52-92-40-126-112'],
];

const SOCIALS: [keyof typeof SOCIAL, string, string][] = [
  ['facebook', 'Facebook', 'M13.6 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6h1.7V3.1A23 23 0 0 0 14.400 3C12 3 10.300 4.500 10.300 7.200v2.400H7.500v3.200h2.800V21Z'],
  ['instagram', 'Instagram', 'M7.500 2.500h9a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5h-9a5 5 0 0 1-5-5v-9a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h9a3 3 0 0 0 3-3v-9a3 3 0 0 0-3-3ZM12 7.200a4.800 4.800 0 1 1 0 9.600 4.800 4.800 0 0 1 0-9.600Zm0 2a2.800 2.800 0 1 0 0 5.600 2.800 2.800 0 0 0 0-5.600ZM17.200 5.600a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400Z'],
  ['google', 'Google', 'M21.400 10.300H12.200v3.700h5.300c-.5 2.400-2.500 3.700-5.300 3.700a5.700 5.700 0 1 1 3.700-10l2.700-2.700A9.500 9.500 0 1 0 12.200 21.500c5.500 0 9.400-3.800 9.400-9.300 0-.7-.1-1.300-.2-1.900Z'],
];

export function Contact() {
  return (
    <section className="contact" data-live>
      <Edge shape="wave" />
      <div className="wrap contact-grid">
        <div className="map" data-map>
          <svg viewBox="0 0 400 340" role="img" aria-label="රත්නපුරයට පැමිණෙන මාර්ග">
            <g className="map-land" fill="none">
              <path d="M-10 60Q90 20 190 66T420 40M-10 130Q80 96 170 128T420 104M-10 262Q100 226 210 250T420 226M-10 326Q120 290 230 312T420 300" />
              <path className="river" d="M410 128C330 138 300 214 236 214S150 156 96 160 20 214-10 206" />
            </g>
            <g className="map-routes" fill="none">
              {TOWNS.map(([n, , , d]) => <path key={n} d={d} pathLength="1" />)}
            </g>
            {TOWNS.map(([n, x, y]) => (
              <g key={n} className="town">
                <circle cx={x} cy={y} r="5.5" />
                <text x={x} y={y + (y > 200 ? 25 : -13)} textAnchor="middle">{n}</text>
              </g>
            ))}
          </svg>
          <div className="map-pin">
            <i /><i /><i />
            <img src="/scene/pin.webp" width="280" height="427" alt="" loading="lazy" />
          </div>
          <b className="map-here">රත්නපුර</b>
        </div>
        <div className="contact-info">
          <h2 lang="en" data-rise><Words text="Sisulka Institute of Higher Education – Rathnapura" /></h2>
          <div className="calls">
            {CONTACT.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} data-rise>
                <i><PhoneIcon /></i>
                <span><small>අමතන්න</small><b>{p.label}</b></span>
              </a>
            ))}
          </div>
          <div className="contact-actions" data-rise>
            <a className="btn btn-green" href={whatsappLink('2029 උසස් පෙළ නව පන්ති පිළිබඳ විස්තර දැනගැනීමට කැමතියි.')} target="_blank" rel="noreferrer">WhatsApp විමසීම්</a>
            <a className="btn btn-red" href={MAPS_URL} target="_blank" rel="noreferrer">පැමිණෙන මඟ බලන්න</a>
          </div>
          <ul className="social" lang="en" data-rise>
            {SOCIALS.map(([id, label, d]) => (
              <li key={id}>
                <a href={SOCIAL[id]} target="_blank" rel="noreferrer">
                  <i><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} fillRule="evenodd" /></svg></i>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="halls">
          <img data-rise src="/images/hall.webp" width="576" height="674" loading="lazy" alt="සිසුල්කා දේශන ශාලාවේ ඉගෙනුම ලබන සිසුන්" />
          <img data-rise src="/images/hall-2.webp" width="464" height="542" loading="lazy" alt="සිසුල්කා දේශන ශාලාවේ ඉගෙනුම ලබන සිසුවියන්" />
          <img data-rise className="qr" src="/images/qr.webp" width="572" height="630" loading="lazy" alt="Sisulka Rathnapura QR කේතය" />
        </div>
      </div>
    </section>
  );
}
