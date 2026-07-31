"use client";

import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Img,
  staticFile,
} from "remotion";

export interface VideoProps {
  title: string;
  subtitle: string;
  color: string;
}

export const VideoComposition: React.FC<VideoProps> = ({
  title,
  subtitle,
  color,
}) => {
  const BackgroundVideoSrc = staticFile('background_still.png');
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Animation values
  const titleOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleScale = interpolate(frame, [0, 30], [0.8, 1], {
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(frame, [20, 50], [0, 1], {
    extrapolateRight: "clamp",
  });

  const rotation = interpolate(frame, [0, durationInFrames], [0, 360], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <Img style={{ zIndex: 999, width: "100%", height: "100%", position: "absolute" }} src={BackgroundVideoSrc} />
      <div
        style={{
          opacity: titleOpacity,
          transform: `scale(${titleScale})`,
        }}
      >
        <h1
          style={{
            fontSize: 80,
            fontWeight: "bold",
            color: "white",
            textAlign: "center",
            margin: 0,
            textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
          }}
        >
          {title}
        </h1>
      </div>

      <div
        style={{
          opacity: subtitleOpacity,
          marginTop: 30,
        }}
      >
        <p
          style={{
            fontSize: 40,
            color: "white",
            textAlign: "center",
            margin: 0,
            textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
          }}
        >
          {subtitle}
        </p>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 100,
          width: 100,
          height: 100,
          borderRadius: "50%",
          backgroundColor: "rgba(255, 255, 255, 0.3)",
          transform: `rotate(${rotation}deg)`,
        }}
      />
    </AbsoluteFill>
  );
};
