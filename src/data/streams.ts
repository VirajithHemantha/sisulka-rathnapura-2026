import { poster, type Poster } from './posters';

export type StreamId = 'arts' | 'commerce' | 'science' | 'tech';

export interface Stream {
  id: StreamId;
  name: string;
  english: string;
  /** The first poster is shown on the card; all of them open in the viewer */
  posters: Poster[];
}

/** Teacher lists cut from the official 2029 flyers. To change a poster, replace its image files and update the size here. */
export const STREAMS: Stream[] = [
  {
    // Biological and Physical Science share one official poster, so they share one card.
    id: 'science',
    name: 'විද්‍යා / ගණිත',
    english: 'Biological & Physical Science',
    posters: [poster('teachers-science', 1600, 2025, '2029 විද්‍යා / ගණිත විෂයන් සහ ගුරුවරුන්')],
  },
  {
    id: 'commerce',
    name: 'වාණිජ',
    english: 'Commerce',
    posters: [poster('teachers-commerce', 1600, 2122, '2029 වාණිජ විෂයන් සහ ගුරුවරුන්')],
  },
  {
    id: 'tech',
    name: 'තාක්ෂණවේදය',
    english: 'Technology',
    posters: [poster('teachers-tech', 1800, 2244, '2029 තාක්ෂණවේදය විෂයන් සහ ගුරුවරුන්')],
  },
  {
    id: 'arts',
    name: 'කලා',
    english: 'Arts',
    posters: [poster('teachers-arts', 1800, 2459, '2029 කලා විෂයන් සහ ගුරුවරුන්')],
  },
];
