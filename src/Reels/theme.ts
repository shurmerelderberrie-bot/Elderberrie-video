import { BRAND } from "../Social/layout";

export { BRAND };

export const INK = "#1F3F86";

export type Theme = "cream" | "blue" | "gingham" | "blush" | "sage";

// Colours for each background style. Text and accents swap so every
// theme keeps strong contrast.
export const THEMES: Record<
  Theme,
  { bg: string; text: string; accent: string; accentText: string; soft: string }
> = {
  cream: {
    bg: `radial-gradient(circle at 50% 38%, ${BRAND.paper} 0%, ${BRAND.cream} 78%)`,
    text: BRAND.blue,
    accent: BRAND.blue,
    accentText: BRAND.paper,
    soft: "rgba(43, 84, 175, 0.08)",
  },
  blue: {
    bg: `radial-gradient(circle at 50% 35%, #3A66C4 0%, ${BRAND.blue} 55%, #22468F 100%)`,
    text: BRAND.paper,
    accent: BRAND.paper,
    accentText: BRAND.blue,
    soft: "rgba(251, 248, 241, 0.12)",
  },
  gingham: {
    bg: [
      "repeating-linear-gradient(0deg, rgba(43,84,175,0.075) 0 44px, transparent 44px 88px)",
      "repeating-linear-gradient(90deg, rgba(43,84,175,0.075) 0 44px, transparent 44px 88px)",
      BRAND.paper,
    ].join(", "),
    text: BRAND.blue,
    accent: BRAND.blue,
    accentText: BRAND.paper,
    soft: "rgba(251, 248, 241, 0.85)",
  },
  blush: {
    bg: "radial-gradient(circle at 50% 38%, #FFF7F3 0%, #F6E3DC 80%)",
    text: "#8E2F45",
    accent: "#B5455F",
    accentText: "#FFF7F3",
    soft: "rgba(181, 69, 95, 0.08)",
  },
  sage: {
    bg: "radial-gradient(circle at 50% 38%, #F8F8F0 0%, #E4EADB 80%)",
    text: "#3E5A3C",
    accent: "#4F7150",
    accentText: "#F8F8F0",
    soft: "rgba(79, 113, 80, 0.1)",
  },
};

// Instagram and Facebook Reels put the caption, buttons and profile over
// the bottom and right of the video. Text stays inside this box.
export const SAFE = { top: 230, bottom: 470, side: 90 };
