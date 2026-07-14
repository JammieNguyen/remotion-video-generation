import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import Icon1 from "./icons/Icon1";
import Icon2 from "./icons/Icon2";
import Icon3 from "./icons/Icon3";

type Props = {
  stageTiming: number;
  stageEnding: number;
};

const STAGE_2_ICON = [
  { id: 1, icon: <Icon1 /> },
  { id: 2, icon: <Icon2 /> },
  { id: 3, icon: <Icon3 /> },
];

const SecondStage = ({ stageTiming, stageEnding }: Props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Calculate the total duration for this stage
  const stageDuration = stageEnding - stageTiming;
  const fadeInDuration = Math.min(30, stageDuration * 0.2); // 20% of stage or 30 frames, whichever is smaller
  const fadeOutDuration = Math.min(10, stageDuration * 0.1); // 10% of stage or 10 frames, whichever is smaller

  return (
    <div
      style={{
        position: "absolute",
        top: "42%",
        left: "45%",
        opacity: interpolate(
          frame,
          [
            stageTiming,
            stageTiming + fadeInDuration,
            stageEnding - fadeOutDuration,
            stageEnding,
          ],
          [0, 1, 1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        ),
      }}
    >
      <div style={{ display: "flex", gap: "90px" }}>
        {STAGE_2_ICON.map((item) => {
          // Adjust delay based on the new shorter duration
          const delay = item.id * Math.min(10, stageDuration / 25); // Scale delay with stage duration

          const iconProgress = spring({
            fps,
            frame,
            delay: stageTiming + delay,
            config: { damping: 12, mass: 1, stiffness: 190 },
          });

          return (
            <h1
              key={item.id}
              style={{
                fontSize: "11rem",
                fontWeight: "900",
                margin: 0,
                padding: 0,
                zIndex: 10,
                opacity: iconProgress,
                scale: iconProgress,
              }}
            >
              {item.icon}
            </h1>
          );
        })}
      </div>
    </div>
  );
};

export default SecondStage;
