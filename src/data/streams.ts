import { poster, type Poster } from './posters';

export type StreamId = 'arts' | 'commerce' | 'science' | 'tech';

export interface Stream {
  id: StreamId;
  name: string;
  english: string;
  /** Teacher list shown on the page */
  names: Poster;
  /** Original flyer, opened by the button */
  flyer: Poster;
}

/** To change a picture, replace its image files and update the size here. */
export const STREAMS: Stream[] = [
  {
    // Biological and Physical Science share one official poster, so they share one card.
    id: 'science',
    name: 'විද්‍යා / ගණිත',
    english: 'Biological & Physical Science',
    names: poster('names-science', 1600, 1924, '2029 විද්‍යා / ගණිත විෂයන් සහ ගුරුවරුන්'),
    flyer: poster('science-maths', 1600, 1600, '2029 විද්‍යා / ගණිත විෂයන් සහ ගුරුවරුන් ඇතුළත් නිල පෝස්ටරය'),
  },
  {
    id: 'commerce',
    name: 'වාණිජ',
    english: 'Commerce',
    names: poster('names-commerce', 1600, 2021, '2029 වාණිජ විෂයන් සහ ගුරුවරුන්'),
    flyer: poster('commerce', 1600, 1600, '2029 වාණිජ විෂයන් සහ ගුරුවරුන් ඇතුළත් නිල පෝස්ටරය'),
  },
  {
    id: 'tech',
    name: 'තාක්ෂණවේදය',
    english: 'Technology',
    names: poster('names-tech', 1800, 2100, '2029 තාක්ෂණවේදය විෂයන් සහ ගුරුවරුන්'),
    flyer: poster('technology', 1800, 1800, '2029 තාක්ෂණවේදය විෂයන් සහ ගුරුවරුන් ඇතුළත් නිල පෝස්ටරය'),
  },
  {
    id: 'arts',
    name: 'කලා',
    english: 'Arts',
    names: poster('names-arts', 1800, 2373, '2029 කලා විෂයන් සහ ගුරුවරුන්'),
    flyer: poster('arts-2029', 1800, 2058, '2029 කලා විෂයන් සහ ගුරුවරුන් ඇතුළත් නිල පෝස්ටරය'),
  },
];
