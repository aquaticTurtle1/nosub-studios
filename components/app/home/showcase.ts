/**
 * Home page video carousel. To swap videos: drop mp4 files into public/home/ and edit this list only.
 * `poster` is optional (a file in public/home/); without one the first frame is shown.
 */
export interface ShowcaseItem {
  src: string;
  poster?: string;
  title: string;
  model: string;
  /** Where the card links to; omit for none. */
  href?: string;
}

export const SHOWCASE: ShowcaseItem[] = [
  { src: "/home/whale.mp4", title: "Whale breach", model: "Wan 3.0", href: "/video" },
  { src: "/home/anime-fight.mp4", title: "Hero vs villain, anime style", model: "Kling 4.5", href: "/video" },
  { src: "/home/hummingbird.mp4", title: "Hummingbird in flight", model: "Wan 3.0", href: "/video" },
];
