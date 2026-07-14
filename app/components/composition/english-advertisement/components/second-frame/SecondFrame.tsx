import React from "react";
import {
  AbsoluteFill,
  Html5Audio,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import Retailer from "./icons/Retailer";
import FirstStage from "./FirstStage";
import SecondStage from "./SecondStage";
import ThirdStage from "./ThirdStage";
import type { AudioItem } from "../../EnglishAdvertisement";

interface SecondFrameProps {
  audioList: AudioItem[];
  // Per-audio durations in frames (null until measured in the parent)
  audioFrameDurations: number[] | null;
  // Total length of the second frame (sum of all audio durations)
  secondFrameDuration: number;
  targetLevel: number;
  bullishNumber: number;
  turnNeutral: number;
}

const SecondFrame: React.FC<SecondFrameProps> = ({
  audioList,
  audioFrameDurations,
  secondFrameDuration,
  targetLevel,
  bullishNumber,
  turnNeutral,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Visual stage timings scale proportionally with the (dynamic) duration
  const STAGE = {
    1: Math.ceil(secondFrameDuration * 0.39),
    2: Math.ceil(secondFrameDuration * 0.39),
    3: Math.ceil(secondFrameDuration * 0.71),
  };

  // Each audio clip's length in frames. Before the real durations are
  // measured, split the total duration evenly as a fallback.
  const frameDurations =
    audioFrameDurations ??
    audioList.map(() => Math.ceil(secondFrameDuration / audioList.length));

  // Cumulative boundaries: [0, len0, len0+len1, ...]. Each audio clip plays
  // back-to-back, and its subtitle shows while it is playing.
  const playlistBoundaries = React.useMemo(() => {
    const boundaries = [0];
    for (let i = 0; i < frameDurations.length; i++) {
      boundaries.push(boundaries[i] + frameDurations[i]);
    }
    return boundaries;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frameDurations.join(",")]);

  // Determine which audio is currently playing and show its subtitle
  const getCurrentStageMessage = () => {
    for (let i = audioList.length - 1; i >= 0; i--) {
      if (frame >= playlistBoundaries[i]) {
        return {
          stage: i + 1,
          message: audioList[i].message,
          startFrame: playlistBoundaries[i],
        };
      }
    }
    return {
      stage: 1,
      message: audioList[0].message,
      startFrame: playlistBoundaries[0],
    };
  };

  const currentStageInfo = getCurrentStageMessage();

  const displayUnderBanner = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ideaProgress = spring({
    fps,
    frame,
    config: { damping: 12 },
  });
  const ideaRotation = interpolate(ideaProgress, [0, 1], [-180, -270], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ideaScale = interpolate(ideaProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(frame, [0, 20], [500, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        opacity: interpolate(
          frame,
          [0, 20, secondFrameDuration, secondFrameDuration + 10],
          [0, 1, 1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        ),
      }}
    >
      {/* Play the audio playlist consecutively, back-to-back */}
      {audioList.map((audioItem, index) => {
        const from = playlistBoundaries[index];
        const durationInFrames = playlistBoundaries[index + 1] - from;
        return (
          <Sequence
            key={`audio-${index}`}
            from={from}
            durationInFrames={durationInFrames}
          >
            <Html5Audio src={audioItem.src} playbackRate={1} volume={0.5} />
          </Sequence>
        );
      })}
      <div
        style={{
          position: "absolute",
          bottom: "64px",
          display: "flex",
          justifyContent: "left",
          width: "900px",
          left: "20px",
          zIndex: 20,
          transform: `translateY(${translateY}px)`,
        }}
      >
        <Retailer />
      </div>
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "60%",
          transform: `translate(-50%, -50%) scale(${ideaScale}) rotate(${ideaRotation}deg)`,
        }}
      >
        {/* Triangle + Half Circle Shape */}
        <svg viewBox="0 0 100 100" width="1800" height="1800">
          <path d="M 20 40 A 30 40 0 0 1 80 40 L 50 90 Z" fill="#3458eb" />
        </svg>
      </div>
      <FirstStage stageTiming={STAGE[1]} />
      <SecondStage stageTiming={STAGE[2]} stageEnding={STAGE[3]} />
      <ThirdStage
        stageTiming={STAGE[3]}
        targetLevel={targetLevel}
        bullishNumber={bullishNumber}
        turnNeutral={turnNeutral}
      />

      {/* Stage transition overlay effect */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: `rgba(255, 255, 255, 0)`,
          pointerEvents: "none",
          zIndex: 15,
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: 0,
          zIndex: 20,
          width: "100%",
          minHeight: "80px",
          backgroundColor: "#292929",
          color: "white",
          fontSize: "20px",
          fontWeight: "500",
          padding: "10px",
          textAlign: "center",
          alignItems: "center",
          justifyContent: "center",
          display: "flex",
          flexDirection: "column", // Stack lines vertically
          gap: "2px", // Small gap between lines
          flexWrap: "wrap",
          opacity: displayUnderBanner,
          wordSpacing: "-2px", // Added negative word spacing for tighter text
          letterSpacing: "-0.5px", // Added tighter letter spacing
        }}
      >
        {currentStageInfo.message &&
          currentStageInfo.message.split("\n").map((line, lineIndex) => (
            <div
              key={`line-${currentStageInfo.stage}-${lineIndex}`}
              style={{
                display: "flex",
                gap: "1px", // Reduced from "4px" to "1px" for tighter word spacing
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              {line.split("").map((char, charIndex) => {
                // Calculate global character index across all lines
                const globalCharIndex =
                  currentStageInfo.message
                    .split("\n")
                    .slice(0, lineIndex)
                    .join("").length + charIndex;

                // Calculate delay for each character based on when the stage starts
                const charDelay = globalCharIndex * 0.2; // 0.2 frames between each character for smoother effect
                const relativeFrame = frame - currentStageInfo.startFrame - 10; // Start 10 frames after stage begins

                const charProgress = spring({
                  fps,
                  frame: relativeFrame - charDelay,
                  config: {
                    damping: 12,
                    stiffness: 100,
                  },
                });

                // Only show character if it's time for it to appear
                const shouldShow = relativeFrame >= charDelay;

                // Add a subtle scale effect for each character appearance
                const charScale = interpolate(charProgress, [0, 1], [0.5, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });

                return (
                  <span
                    key={`${currentStageInfo.stage}-${lineIndex}-${charIndex}`}
                    style={{
                      display: "inline-block",
                      transform: `scale(${charScale})`,
                      opacity: shouldShow ? charProgress : 0,
                      color: "white",
                      transition: "color 0.3s ease",
                    }}
                  >
                    {char === " " ? (
                      <span style={{ width: "2px", display: "inline-block" }} />
                    ) : (
                      char
                    )}
                  </span>
                );
              })}
            </div>
          ))}
      </div>
    </AbsoluteFill>
  );
};

export default SecondFrame;
