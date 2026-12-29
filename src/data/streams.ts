import { poster, type Poster } from './posters';
import { COMMERCE_POSTERS } from './results';

export type StreamId = 'arts' | 'commerce' | 'science' | 'tech';

export interface Stream {
  id: StreamId;
  name: string;
  english: string;
  /** The first poster is shown on the card; all of them open in the viewer */
  posters: Poster[];
  /** Short note beside the button */
  caption?: string;
  /** true = no course poster yet, so the viewer also offers a direct inquiry */
  inquiry?: boolean;
}

const scienceMaths = poster('science-maths', 1600, 1600, '2029 Science / Maths විෂයන් සහ ගුරුවරුන් ඇතුළත් නිල පෝස්ටරය');

/** To change a poster, replace its image files and update the size here. */
export const STREAMS: Stream[] = [
  {
    id: 'arts',
    name: 'කලා',
    english: 'Arts',
    posters: [poster('arts', 1800, 2058, '2029 කලා විෂයන් සහ ගුරුවරුන් ඇතුළත් නිල පෝස්ටරය')],
  },
  {
    // Put the 2029 Commerce course poster first here when it is available, then remove caption and inquiry.
    id: 'commerce',
    name: 'වාණිජ',
    english: 'Commerce',
    posters: COMMERCE_POSTERS,
    caption: '2025 ප්‍රතිඵල',
    inquiry: true,
  },
  {
    // Biological and Physical Science share one official poster, so they share one card.
    id: 'science',
    name: 'විද්‍යා / ගණිත',
    english: 'Biological & Physical Science',
    posters: [scienceMaths],
  },
  {
    id: 'tech',
    name: 'තාක්ෂණවේදය',
    english: 'Technology',
    posters: [
      poster('technology', 1800, 1800, '2029 තාක්ෂණවේදය විෂයන් සහ ගුරුවරුන් ඇතුළත් නිල පෝස්ටරය'),
      poster('technology-team', 2000, 1872, '2029 තාක්ෂණවේදය නව පන්ති සහ පෙර වසරවල ප්‍රතිඵල'),
    ],
  },
];
