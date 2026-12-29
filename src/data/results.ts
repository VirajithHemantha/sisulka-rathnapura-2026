import { poster, type Poster } from './posters';

export interface Result {
  year: string;
  caption: string;
  poster: Poster;
}

const commerce2025 = poster('results-2025-commerce', 2000, 1872, '2025 රත්නපුර දිස්ත්‍රික් වාණිජ අංශයේ පළමු 10ට 08ක්');
const commerce2024 = poster('letter-2024-commerce', 2000, 1872, '2024 වාණිජ අංශයේ රත්නපුර දිස්ත්‍රික් ප්‍රථම ස්ථානය');
const commerce2023 = poster('letter-2023-commerce', 2000, 1872, '2023 වාණිජ අංශයේ රත්නපුර දිස්ත්‍රික් ප්‍රථම ස්ථානය');

export const COMMERCE_POSTERS = [commerce2025, commerce2024, commerce2023];

/** Figures are the ones printed on each official results poster. */
export const RESULTS: Result[] = [
  { year: '2025', caption: 'විද්‍යා / ගණිත – දිස්ත්‍රික් පළමු 10ට 15ක්', poster: poster('results-2025-science', 2000, 1872, '2025 රත්නපුර දිස්ත්‍රික් විද්‍යා/ගණිත පළමු 10ට 15ක්') },
  { year: '2025', caption: 'වාණිජ – දිස්ත්‍රික් පළමු 10ට 08ක්', poster: commerce2025 },
  { year: '2024 / 2025', caption: 'Engineering Technology – දිස්ත්‍රික් ප්‍රථම ස්ථාන', poster: poster('letters-technology', 2000, 1872, '2024 සහ 2025 Engineering Technology රත්නපුර දිස්ත්‍රික් ප්‍රථම ස්ථාන') },
  { year: '2024', caption: 'විද්‍යා / ගණිත – දිස්ත්‍රික් පළමු 10ට 18ක්', poster: poster('results-2024-science', 2000, 1872, '2024 Science/Maths දිස්ත්‍රික් පළමු 10ට 18ක්') },
  { year: '2024', caption: 'වාණිජ – දිස්ත්‍රික් ප්‍රථම ස්ථානය', poster: commerce2024 },
  { year: '2023', caption: 'විද්‍යා / ගණිත – දිස්ත්‍රික් පළමු 10ට 19ක්', poster: poster('results-2023-science', 2000, 1872, '2023 Science/Maths දිස්ත්‍රික් පළමු 10ට 19ක්') },
  { year: '2023', caption: 'වාණිජ – දිස්ත්‍රික් ප්‍රථම ස්ථානය', poster: commerce2023 },
];
