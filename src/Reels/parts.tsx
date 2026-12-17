import React from "react";
import {
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { HAND_FONT, SERIF_FONT } from "../Social/fonts";

// The website's "-front" photos show the card on a cream table with a
// shadow. These numbers crop to just the card (A5 shape) so it can sit on
// any background with our own shadow.
const SRC_W = 1200;
const SRC_H = 1500;
const CROP = { x: 176, y: 160, w: 852, h: 1204 };
export const CARD_RATIO = CROP.h / CROP.w;

export const cardSrc = (slug: string) => `cards/${slug}-front.webp`;
export const handsSrc = (slug: string) => `cards/${slug}.webp`;

export const CardFace: React.FC<{
  slug: string;
  width: number;
  style?: React.CSSProperties;
  shadow?: boolean;
}> = ({ slug, width, style, shadow = true }) => {
  const s = width / CROP.w;
  return (
    <div
      style={{
        width,
        height: width * CARD_RATIO,
        position: "relative",
        overflow: "hidden",
        borderRadius: 4,
        boxShadow: shadow
          ? "0 30px 60px rgba(20, 35, 80, 0.28), 0 8px 18px rgba(20, 35, 80, 0.18)"
          : undefined,
        flexShrink: 0,
        ...style,
      }}
    >
      <Img
        src={staticFile(cardSrc(slug))}
        style={{
          position: "absolute",
          width: SRC_W * s,
          height: SRC_H * s,
          left: -CROP.x * s,
          top: -CROP.y * s,
          maxWidth: "none",
        }}
      />
    </div>
  );
};

// A 4:5 photo (card held in hands, or a bundle collage), with rounded
// corners.
export const Photo: React.FC<{
  src: string;
  width: number;
  zoom?: number;
  style?: React.CSSProperties;
}> = ({ src, width, zoom = 1, style }) => (
  <div
    style={{
      width,
      height: width * 1.25,
      overflow: "hidden",
      borderRadius: 28,
      boxShadow: "0 30px 60px rgba(20, 35, 80, 0.25)",
      flexShrink: 0,
      ...style,
    }}
  >
    <Img
      src={staticFile(src)}
      style={{ width: "100%", height: "100%", transform: `scale(${zoom})` }}
    />
  </div>
);

export const Hand: React.FC<{
  children: React.ReactNode;
  size: number;
  color: string;
  style?: React.CSSProperties;
}> = ({ children, size, color, style }) => (
  <div
    style={{
      fontFamily: HAND_FONT,
      fontWeight: 700,
      fontSize: size,
      lineHeight: 1.02,
      letterSpacing: 1.5,
      color,
      textAlign: "center",
      textWrap: "balance",
      ...style,
    }}
  >
    {children}
  </div>
);

export const Serif: React.FC<{
  children: React.ReactNode;
  size: number;
  color: string;
  italic?: boolean;
  style?: React.CSSProperties;
}> = ({ children, size, color, italic, style }) => (
  <div
    style={{
      fontFamily: SERIF_FONT,
      fontStyle: italic ? "italic" : "normal",
      fontSize: size,
      lineHeight: 1.3,
      color,
      textAlign: "center",
      textWrap: "balance",
      ...style,
    }}
  >
    {children}
  </div>
);

export const Pill: React.FC<{
  children: React.ReactNode;
  bg: string;
  color: string;
  size?: number;
  style?: React.CSSProperties;
}> = ({ children, bg, color, size = 54, style }) => (
  <div
    style={{
      fontFamily: HAND_FONT,
      fontWeight: 700,
      fontSize: size,
      lineHeight: 1,
      padding: `${size * 0.28}px ${size * 0.8}px`,
      borderRadius: 999,
      backgroundColor: bg,
      color,
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {children}
  </div>
);

// A tick drawn with borders, so it never depends on a font having the
// glyph.
export const Tick: React.FC<{ size: number; color: string; bg: string }> = ({
  size,
  color,
  bg,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size,
      backgroundColor: bg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }}
  >
    <div
      style={{
        width: size * 0.26,
        height: size * 0.48,
        borderRight: `${size * 0.1}px solid ${color}`,
        borderBottom: `${size * 0.1}px solid ${color}`,
        transform: "translateY(-12%) rotate(45deg)",
      }}
    />
  </div>
);

// --- animation helpers -------------------------------------------------

export const usePop = (delay = 0, damping = 14) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping } });
};

export const useSmooth = (delay = 0, damping = 200) => usePop(delay, damping);

export const ease = (
  frame: number,
  input: [number, number],
  output: [number, number],
) =>
  interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.45, 0, 0.2, 1),
  });

// Same as usePop, for use inside loops where hooks aren't allowed.
export const pop = (frame: number, fps: number, delay = 0, damping = 14) =>
  spring({ frame: frame - delay, fps, config: { damping } });
