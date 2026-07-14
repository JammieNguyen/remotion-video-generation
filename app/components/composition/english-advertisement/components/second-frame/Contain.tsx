import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

type Props = {
  stageTiming: number;
};

const ThirdStage = ({ stageTiming }: Props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timing constants relative to stageTiming
  const STAGE_1_START = stageTiming;
  const STAGE_2_START = stageTiming + 90;
  const STAGE_3_START = stageTiming + 210;

  // --- Stage 1 Animations ---
  const bearishProgress = spring({
    fps,
    frame: frame - STAGE_1_START,
    config: { damping: 14 },
  });

  const bearishCounter = interpolate(
    frame,
    [STAGE_1_START, STAGE_1_START + 60],
    [0, 5.245],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const bearishTranslateY_Stage2 = spring({
    fps,
    frame: frame - STAGE_2_START,
    config: { damping: 14 },
  });
  const bearishTranslateY_Stage3 = spring({
    fps,
    frame: frame - STAGE_3_START,
    config: { damping: 14 },
  });

  const bearishY =
    interpolate(bearishTranslateY_Stage2, [0, 1], [0, 200]) -
    interpolate(bearishTranslateY_Stage3, [0, 1], [0, 400]);

  // Main opacity to fade in this stage when it starts
  const mainOpacity = interpolate(
    frame,
    [stageTiming - 10, stageTiming],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // --- Stage 2 Animations ---
  const targetLevelProgress = spring({
    fps,
    frame: frame - STAGE_2_START - 10,
    config: { damping: 14 },
  });

  const targetCounter = interpolate(
    frame,
    [STAGE_2_START + 10, STAGE_2_START + 70],
    [0, 0.849],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const greenArrowProgress = spring({
    fps,
    frame: frame - STAGE_2_START - 20,
    config: { damping: 14 },
  });

  const targetLevelFadeOut = interpolate(
    frame,
    [STAGE_3_START, STAGE_3_START + 15],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // --- Stage 3 Animations ---
  const neutralProgress = spring({
    fps,
    frame: frame - STAGE_3_START - 10,
    config: { damping: 14 },
  });

  const neutralCounter = interpolate(
    frame,
    [STAGE_3_START + 10, STAGE_3_START + 70],
    [0, 50],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const redArrowProgress = spring({
    fps,
    frame: frame - STAGE_3_START - 20,
    config: { damping: 14 },
  });

  return (
    <div
      style={{
        position: "absolute",
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        opacity: mainOpacity,
        fontFamily: "Georgia, serif",
      }}
    >
      {/* Target Level Block (Top) */}
      <div
        style={{
          position: "absolute",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `translateY(-200px) scale(${targetLevelProgress})`,
          opacity: targetLevelFadeOut,
        }}
      >
        <h2 style={{ fontSize: "2rem", margin: 0, fontWeight: "normal" }}>
          Target Level
        </h2>
        <h1 style={{ fontSize: "6rem", margin: 0 }}>
          {targetCounter.toFixed(4)}
        </h1>
      </div>

      {/* Green Up Arrow (Center) */}
      <div
        style={{
          position: "absolute",
          transform: `scale(${greenArrowProgress})`,
          opacity: targetLevelFadeOut,
        }}
      >
        <svg width="60" height="60" viewBox="0 0 100 100">
          <polygon points="50,15 95,85 5,85" fill="#32cd32" />
        </svg>
      </div>

      {/* Bearish AUD vs. CHF Block (Moves) */}
      <div
        style={{
          position: "absolute",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `translateY(${bearishY}px) scale(${bearishProgress})`,
        }}
      >
        <h2 style={{ fontSize: "2rem", margin: 0, fontWeight: "normal" }}>
          Bearish AUD vs. CHF
        </h2>
        <h1 style={{ fontSize: "6rem", margin: 0 }}>
          {bearishCounter.toFixed(4)}
        </h1>
      </div>

      {/* Red Down Arrow (Center) */}
      <div
        style={{
          position: "absolute",
          transform: `translateY(-20px) scale(${redArrowProgress})`,
        }}
      >
        <svg width="60" height="60" viewBox="0 0 100 100">
          <polygon points="5,15 95,15 50,85" fill="#e80000" />
        </svg>
      </div>

      {/* Turn Neutral Block (Bottom) */}
      <div
        style={{
          position: "absolute",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `translateY(200px) scale(${neutralProgress})`,
        }}
      >
        <h1 style={{ fontSize: "6rem", margin: 0 }}>
          {Math.floor(neutralCounter)}
        </h1>
        <h2
          style={{
            fontSize: "2.5rem",
            margin: 0,
            fontWeight: "normal",
            marginTop: "10px",
          }}
        >
          Turn Neutral
        </h2>
      </div>
    </div>
  );
};

export default ThirdStage;
