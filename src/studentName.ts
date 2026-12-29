/** Personal links look like  /?name=කවිඳු  (or the shorter  /?n=කවිඳු ). */
export function getStudentName(search = window.location.search): string {
  const p = new URLSearchParams(search);
  const raw = p.get('name') ?? p.get('n') ?? '';
  // Drop invisible control characters but keep ZWJ/ZWNJ, which Sinhala spelling needs.
  const clean = raw.replace(/[\u0000-\u001f\u007f<>\[\]{}]/g, ' ').replace(/\s+/g, ' ').trim();
  return Array.from(clean).slice(0, 48).join('');
}
