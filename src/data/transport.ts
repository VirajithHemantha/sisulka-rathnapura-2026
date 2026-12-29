import { poster, type Poster } from './posters';

/** Transcribed from the official Sisulka Transport Service poster. */
export interface Route {
  from: string;
  time: string;
  phone: string;
}
export interface Region {
  name: string;
  note?: string;
  routes: Route[];
}

export const REGIONS: Region[] = [
  {
    name: 'බලංගොඩ',
    routes: [
      { from: 'පින්නවලින්', time: '6.05', phone: '0742621122' },
      { from: 'රාස්සගලින්', time: '6.30', phone: '0761684215' },
      { from: 'පඹහින්නෙන්', time: '6.15', phone: '0705958664' },
      { from: 'වැලිගෙපොලින්', time: '6.10', phone: '0743080657' },
      { from: 'බලංගොඩින්', time: '7.00', phone: '0742621122' },
    ],
  },
  {
    name: 'ඇඹිලිපිටිය',
    routes: [
      { from: 'ඇඹිලිපිටියෙන්', time: '6.00', phone: '0778654471' },
      { from: 'පල්ලෙබැද්දෙන්', time: '6.50', phone: '0742654473' },
      { from: 'ගොඩකවෙලින්', time: '6.45', phone: '0743354472' },
      { from: 'මාදම්පෙන්', time: '7.00', phone: '0743154474' },
    ],
  },
  {
    name: 'අවිස්සාවේල්ල',
    routes: [
      { from: 'අවිස්සාවේල්ලෙන්', time: '6.30', phone: '0774488050' },
      { from: 'අවිස්සාවේල්ලෙන්', time: '6.30', phone: '0740978788' },
      { from: 'ඇහැලියගොඩින්', time: '7.00', phone: '0764416381' },
    ],
  },
  {
    name: 'කලවාන',
    routes: [
      { from: 'කලවානෙන්', time: '6.30', phone: '0761148614' },
      { from: 'කලවානෙන්', time: '6.30', phone: '0704198614' },
    ],
  },
  {
    name: 'රුවන්වැල්ල',
    note: 'මෙම බස් රථය දෙහිඕවිට – පනාවල හරහා ධාවනය වේ.',
    routes: [{ from: 'රුවන්වැල්ලෙන්', time: '6.00', phone: '0701222508' }],
  },
  {
    name: 'අයගම',
    routes: [{ from: 'අයගමින්', time: '6.30', phone: '0773578675' }],
  },
];

export const TRANSPORT_NOTES = [
  'බස් රථ ආරම්භක ස්ථානයේ සිට සිසුල්කා දක්වා අතරමග ඕනෑම සිසුල්කා දරුවෙකුට බස් රථ වල පැමිණිය හැක.',
  'පන්ති ඒමට හා පන්ති අවසන් වූ පසු නැවත නිවෙස් කරා යාමටද මෙම සේවය ක්‍රියාත්මකයි.',
  'මාසයක පමණ කාලයක් දරුවන්ට තනිව පන්ති ඒම පුහුණු වන තුරු දෙමාපියන්ටද මෙම බස් රථවල පැමිණිය හැක.',
];

export const TRANSPORT_POSTER: Poster = poster('transport', 1273, 1600, 'සිසුල්කා නොමිලේ ප්‍රවාහන සේවයේ සම්පූර්ණ කාලසටහන');

export const TRANSPORT_GALLERY: Poster[] = [
  poster('transport-fleet', 2000, 1872, 'දැන් බස් රථ 18ක් නොමිලේ – ප්‍රවාහන මාර්ග පෝස්ටරය'),
  poster('transport-life', 2000, 1872, 'සමාජ සත්කාරයක් – බස් රථ 18ක් සම්පූර්ණයෙන්ම නොමිලේ'),
  poster('transport-free', 1506, 1070, 'සිසුල්කා නොමිලේ ප්‍රවාහන සේවය පෝස්ටරය'),
];
