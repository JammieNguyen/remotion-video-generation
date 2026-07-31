import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { useLanguage } from "../../locales/LanguageContext";

type Props = {
  stageTiming: number;
  targetLevel: number;
  bullishNumber: number;
  turnNeutral: number;
};

const ThirdStage = ({
  stageTiming,
  targetLevel,
  bullishNumber,
  turnNeutral,
}: Props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { t, lang } = useLanguage();

  // English shows 2 decimal places; Chinese shows 4.
  const decimals = lang === "en" ? 2 : 4;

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

  // Dedicated spring for the number to zoom in smoothly from screen size
  const bearishNumberScaleProgress = spring({
    fps,
    frame: frame - STAGE_1_START,
    config: { damping: 20, stiffness: 90 },
  });

  const bearishNumberScale = interpolate(
    bearishNumberScaleProgress,
    [0, 1],
    [20, 1.0]
  );

  const bearishCounter = interpolate(
    frame,
    [STAGE_1_START, STAGE_1_START + 60],
    [0, targetLevel],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const targetLevelCounter = interpolate(
    frame,
    [STAGE_2_START + 10, STAGE_2_START + 70],
    [0, bullishNumber],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const turnNeutralCounter = interpolate(
    frame,
    [STAGE_3_START + 10, STAGE_3_START + 70],
    [0, turnNeutral],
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
    interpolate(bearishTranslateY_Stage3, [0, 1], [0, 440]);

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

  const greenArrowProgress = spring({
    fps,
    frame: frame - STAGE_2_START - 10,
    config: {
      damping: 8, // Reduced damping for more bounce
      stiffness: 120, // Increased stiffness for snappier animation
    },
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

  const redArrowProgress = spring({
    fps,
    frame: frame - STAGE_3_START - 10,
    config: {
      damping: 8, // Reduced damping for more bounce
      stiffness: 120, // Increased stiffness for snappier animation
    },
  });
  return (
    <div
      style={{
        position: "absolute",
        top: "40%",
        left: "75%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: mainOpacity,
      }}
    >
      {/* Target Level Block (Top) */}
      <div
        style={{
          position: "absolute",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `translateY(-220px) scale(${targetLevelProgress})`,
          opacity: targetLevelFadeOut,
        }}
      >
        <p
          style={{
            fontSize: "3.5rem",
            margin: 0,
            fontWeight: "bold",
            whiteSpace: "nowrap",
          }}
        >
          {t.secondFrame.thirdStage.targetLevel}
        </p>
        <p style={{ fontSize: "7rem", margin: 0, fontWeight: "bold" }}>
          {targetLevelCounter.toFixed(decimals)}
        </p>
      </div>

      {/* Green Up Arrow (Center) */}
      <div
        style={{
          position: "absolute",
          top: "50px",
          left: "50%",
          transform: `translateX(-50%) scale(${greenArrowProgress})`,
          opacity: targetLevelFadeOut,
        }}
      >
        <svg width="110" height="110" viewBox="0 0 100 100">
          <polygon points="50,15 95,85 5,85" fill="#32cd32" />
        </svg>
      </div>

      {/* Bearish AUD vs. CHF Block (Moves) */}
      <div
        style={{
          position: "absolute",
          display: "flex",
          gap: "10px",
          fontSize: "1.5rem",
          flexDirection: "column",
          alignItems: "center",
          transform: `translateY(${bearishY}px)`,
        }}
      >
        <p
          style={{
            fontSize: "3.5rem",
            margin: 0,
            fontWeight: "bold",
            whiteSpace: "nowrap",
            transform: `scale(${bearishProgress})`,
            opacity: bearishProgress,
          }}
        >
          {t.secondFrame.thirdStage.bullish}
        </p>
        <p
          style={{
            fontSize: "7rem",
            margin: 0,
            fontWeight: "bold",
            transform: `scale(${bearishNumberScale})`,
            opacity: bearishProgress,
          }}
        >
          {bearishCounter.toFixed(decimals)}
        </p>
      </div>

      {/* Red Down Arrow (Center) */}
      <div
        style={{
          position: "absolute",
          top: "100px",
          left: "50%",
          transform: `translateX(-50%) translateY(-20px) scale(${redArrowProgress})`,
        }}
      >
        <svg width="110" height="110" viewBox="0 0 100 100">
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
        <p style={{ fontSize: "7rem", margin: 0, fontWeight: "bold" }}>
          {turnNeutralCounter.toFixed(decimals)}
        </p>
        <p
          style={{
            fontSize: "3.5rem",
            margin: 0,
            fontWeight: "bold",
            marginTop: "10px",
            whiteSpace: "nowrap",
          }}
        >
          {t.secondFrame.thirdStage.turnNeutral}
        </p>
      </div>
    </div>
  );
};

export default ThirdStage;
