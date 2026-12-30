/**
 * Clips in the homepage hero strip, in play order. Each one is real client
 * work with two files in /public/strip: <file>.webp (finished) and
 * <file>-raw.webp (the same frame, ungraded look).
 *
 * `line` is what we did for the client. Only put a number here if it is
 * confirmed in caseStudies.ts.
 */
export interface HeroClip {
  file: string;
  /** width / height of the artwork */
  ratio: number;
  client: string;
  line: string;
  caseStudy: string;
  /** Self-hosted video that plays once the clip is past the playhead. */
  video?: string;
}

export const HERO_CLIPS: HeroClip[] = [
  { file: "marshall-lutteya", ratio: 0.562, client: "Marshall Ahmad", line: "'Lutteya' launch reel", caseStudy: "marshall" },
  { file: "afsana-wedding", ratio: 0.562, client: "Nail Art by Afsana", line: "44 WhatsApp leads in 30 days", caseStudy: "afsana", video: "/videos/afsana/wedding-season.mp4" },
  { file: "zoro-pizza", ratio: 0.747, client: "Zoro Broast", line: "Menu launch campaign", caseStudy: "zorobroast" },
  { file: "flight-bba", ratio: 0.562, client: "Flight Education", line: "Reels series", caseStudy: "flight" },
  { file: "zameen-projects", ratio: 1, client: "Zameen.com", line: "Property launch ads", caseStudy: "zameen" },
  { file: "asma-fireplace", ratio: 0.563, client: "Asma Tariq Studio", line: "Studio booking reels", caseStudy: "asmatariq" },
  { file: "starshah", ratio: 1, client: "Star Shah", line: "1.2M+ views on 'Haule Haule'", caseStudy: "starshah" },
  { file: "afsana-glitter", ratio: 0.562, client: "Nail Art by Afsana", line: "WhatsApp ad", caseStudy: "afsana", video: "/videos/afsana/glitter-ombre-water.mp4" },
  { file: "etihad-launch", ratio: 1.778, client: "Etihad Town", line: "Phase IV launch promotion", caseStudy: "etihadtown" },
  { file: "marshall-red", ratio: 0.563, client: "Marshall Ahmad", line: "Behind-the-scenes reel", caseStudy: "marshall" },
  { file: "zoro-broast", ratio: 0.806, client: "Zoro Broast", line: "Social posters", caseStudy: "zorobroast" },
  { file: "flight-grades", ratio: 0.563, client: "Flight Education", line: "Reels series", caseStudy: "flight" },
  { file: "stitch-garden", ratio: 1.286, client: "Stitch", line: "Collection campaign", caseStudy: "stitch" },
  { file: "afsana-red", ratio: 0.562, client: "Nail Art by Afsana", line: "WhatsApp ad", caseStudy: "afsana", video: "/videos/afsana/red-chrome-swirl-v2.mp4" },
];
