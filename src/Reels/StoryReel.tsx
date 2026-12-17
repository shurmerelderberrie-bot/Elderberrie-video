import React from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  useCurrentFrame,
  type CalculateMetadataFunction,
} from "remotion";
import { z } from "zod";
import { SceneView, sceneDuration, type Scene } from "./scenes";
import { THEMES, type Theme } from "./theme";

// Scenes overlap by this many frames so each one fades into the next.
const OVERLAP = 10;

export const storyReelSchema = z.object({
  theme: z.enum(["cream", "blue", "gingham", "blush", "sage"]),
  scenes: z.array(z.any()),
});

export type StoryReelProps = { theme: Theme; scenes: Scene[] };

export const storyDuration = (scenes: Scene[]) =>
  scenes.reduce((sum, s) => sum + sceneDuration(s), 0) -
  OVERLAP * Math.max(0, scenes.length - 1);

export const calculateStoryMetadata: CalculateMetadataFunction<
  StoryReelProps
> = ({ props }) => ({ durationInFrames: storyDuration(props.scenes) });

const Fade: React.FC<{
  dur: number;
  first: boolean;
  last: boolean;
  children: React.ReactNode;
}> = ({ dur, first, last, children }) => {
  const frame = useCurrentFrame();
  const fadeIn = first
    ? 1
    : interpolate(frame, [0, OVERLAP], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = last
    ? 1
    : interpolate(frame, [dur - OVERLAP, dur], [1, 0], {
        extrapolateLeft: "clamp",
      });
  const scale = first
    ? 1
    : interpolate(frame, [0, OVERLAP * 2], [1.03, 1], {
        extrapolateRight: "clamp",
      });
  return (
    <AbsoluteFill
      style={{ opacity: Math.min(fadeIn, fadeOut), transform: `scale(${scale})` }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const StoryReel: React.FC<StoryReelProps> = ({ theme, scenes }) => {
  let from = 0;
  return (
    <AbsoluteFill style={{ background: THEMES[theme].bg }}>
      {scenes.map((scene, i) => {
        const dur = sceneDuration(scene);
        const start = from;
        from += dur - OVERLAP;
        return (
          <Sequence key={i} from={start} durationInFrames={dur}>
            <Fade dur={dur} first={i === 0} last={i === scenes.length - 1}>
              <SceneView scene={scene} theme={theme} dur={dur} />
            </Fade>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
