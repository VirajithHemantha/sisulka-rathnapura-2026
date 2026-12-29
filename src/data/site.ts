/**
 * Everything the institute may need to change lives in this folder.
 * Details below are taken from the official 2029 posters and the client brief.
 */
export const EVENT = {
  /** 31 December 2026, 8.30 AM, Sri Lanka time */
  startsAt: '2026-12-31T08:30:00+05:30',
  title: 'සිසුල්කා – 2029 උසස් පෙළ නව පන්ති ආරම්භය',
  venue: 'Sisulka Higher Education, Ratnapura',
};

export const CONTACT = {
  phones: [
    { label: '070 633 0330', tel: '+94706330330' },
    { label: '071 264 3509', tel: '+94712643509' },
  ],
  /** Printed as the WhatsApp number on the official transport posters */
  whatsapp: '94706330330',
};

export const SOCIAL = {
  facebook: 'https://www.facebook.com/SisulkaRatnapura',
  instagram: 'https://www.instagram.com/sisulka_ratnapura/',
  /** The institute's Google listing */
  google: 'https://share.google/4kOzJLg1v3wgbRzXf',
};

/** Google Maps, by the exact name on the institute's Google listing. */
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Sisulka Higher Education (Pvt) Ltd, Ratnapura');

export const whatsappLink = (message: string) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
