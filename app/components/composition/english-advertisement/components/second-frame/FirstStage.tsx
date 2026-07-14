import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { useLanguage } from "../../locales/LanguageContext";

type Props = {
  stageTiming: number;
};

const FirstStage = ({ stageTiming }: Props) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const { t } = useLanguage();

  const textProgress = spring({
    fps,
    frame,
    config: {
      damping: 12,
      stiffness: 100,
    },
  });

  const textTranslateX = interpolate(textProgress, [0, 1], [800, 0]);

  // Gradual movement animations throughout the first stage
  const firstUnitMoveUp = interpolate(
    frame,
    [0, stageTiming],
    [0, -50], // Move up 50px over the duration of the first stage
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const secondUnitMoveDown = interpolate(
    frame,
    [0, stageTiming],
    [0, 50], // Move down 50px over the duration of the first stage
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <div
      style={{
        position: "absolute",
        left: "24%",
        width,
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateX(${textTranslateX}px)`,
        opacity: interpolate(
          frame,
          [0, 20, stageTiming - 5, stageTiming],
          [0, 1, 1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        ),
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: "20px",
            transform: `translateY(${firstUnitMoveUp}px)`, // Apply upward movement
          }}
        >
          <h1
            style={{
              fontSize: "10rem",
              fontWeight: "900",
              margin: 0,
              padding: 0,
              zIndex: 10,
            }}
          >
            {t.secondFrame.firstStage.firstUnit}
          </h1>
          <svg width="160" height="160" viewBox="0 0 100 100">
            <polygon points="50,15 95,85 5,85" fill="#32cd32" />
          </svg>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: "28px",
            transform: `translateY(${secondUnitMoveDown}px)`, // Apply downward movement
          }}
        >
          <h1
            style={{
              fontSize: "10rem",
              fontWeight: "900",
              margin: 0,
              padding: 0,
              zIndex: 10,
            }}
          >
            {t.secondFrame.firstStage.secondUnit}
          </h1>
          <svg width="160" height="160" viewBox="0 0 100 100">
            <polygon points="5,15 95,15 50,85" fill="#e80000" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default FirstStage;
