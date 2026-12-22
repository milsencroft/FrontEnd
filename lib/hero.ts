/**
 * The home hero photograph. Leave HERO as null until real, licensed files exist in /public/hero
 * (see docs/PHOTO-CREDITS.md and scripts/make-hero-images.mjs). With null the hero shows the plain Noir screen
 * over the site film; nothing is drawn in place of a photograph.
 *
 * When the files exist, set for example:
 *   export const HERO: HeroImage = {
 *     base: "/hero",
 *     desktop: { widths: [1280, 1920, 2560], width: 2560, height: 1707, focal: "70% 50%" },
 *     mobile:  { widths: [640, 960, 1280], width: 1280, height: 1920, focal: "50% 40%" },
 *     credit: "Photographer, source (licence)",
 *   };
 */
export interface HeroSet { widths: number[]; width: number; height: number; focal: string }
export interface HeroImage { base: string; desktop: HeroSet; mobile: HeroSet; credit: string }

export const HERO: HeroImage | null = {
  base: "/hero",
  desktop: { widths: [1280, 1920, 2560], width: 2560, height: 1707, focal: "62% 50%" },
  mobile: { widths: [640, 960, 1280], width: 1280, height: 1920, focal: "50% 50%" },
  credit: "Hardik Monga, Unsplash (Unsplash Licence); graded for the house",
};

/** Reimei panel photograph, served from /public/places (see docs/PHOTO-CREDITS.md). */
export const JAPAN: HeroImage = {
  base: "/places",
  desktop: { widths: [1280, 1920, 2560], width: 2560, height: 1703, focal: "50% 55%" },
  mobile: { widths: [640, 960, 1280], width: 1280, height: 1920, focal: "50% 55%" },
  credit: "Samuel Berner, Unsplash (Unsplash Licence); graded for the house",
};
