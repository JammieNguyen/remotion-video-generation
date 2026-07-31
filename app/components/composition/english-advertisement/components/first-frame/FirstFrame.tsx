import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { useLanguage } from "../../locales/LanguageContext";

type Props = {};

const FirstFrame = (props: Props) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const { t, lang } = useLanguage();

  // English is space-delimited, so animate word by word. Chinese has no word
  // separators, so animate character by character instead.
  const segmentsOf = (text: string) =>
    lang === "en" ? text.split(" ") : Array.from(text);
  const segmentsOfUnit = (text: string) =>
    lang === "en" ? text.split("") : Array.from(text);

  const startDelay = 245 - fps;
  const progress = spring({
    fps,
    frame: frame - startDelay,
    config: { damping: 10, mass: 1, stiffness: 50 },
    reverse: true,
  });
  const scale = interpolate(progress, [0, 1], [0, 1]);

  const SHOW_OTHERS = 60; // 2 seconds

  // Move up animation starts at frame 60
  const moveUpProgress = spring({
    fps,
    frame: frame - SHOW_OTHERS,
    config: { damping: 14 },
  });

  // Slide up animation - no spring
  const translateXLine1 = interpolate(moveUpProgress, [0, 1], [200, 0]);

  // Calculate the offset to center the h1 initially.
  const translateY = interpolate(moveUpProgress, [0, 1], [130, 0]);

  // Opacity for the rest of the items
  const othersOpacity = interpolate(
    frame,
    [SHOW_OTHERS, SHOW_OTHERS + 15],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const calendarPopProgress = Math.max(
    0,
    spring({
      fps,
      frame: frame - SHOW_OTHERS,
      config: { damping: 12, stiffness: 80 },
    }),
  );

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        width: "100%",
        color: "white",
        fontFamily: "'Noto Sans SC', sans-serif",
        transform: `scale(${scale})`,
      }}
    >
      {/* Target Level Block */}
      <div
        style={{
          position: "absolute",
          display: "flex",
          padding: "50px",
          flexDirection: "column",
          alignItems: "center",
          transform: `translateY(${translateY}px)`,
        }}
      >
        <p
          style={{
            fontSize: "5rem",
            fontWeight: "normal",
            whiteSpace: "pre",
            marginBottom: "40px",
            color: "#42c22f",
            transform: `translateX(${translateXLine1}px)`,
          }}
        >
          {segmentsOf(t.firstFrame.line1).map((word, wordIndex, arr) => {
            const wordDelay = wordIndex * 5; // 5 frames between segments

            // Direct interpolation without spring for smooth shrinking
            const progress = interpolate(
              frame - SHOW_OTHERS - wordDelay,
              [0, 15],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              },
            );

            // Start large (1.3x) and shrink to normal (1.0x) - no spring
            const scale = interpolate(progress, [0, 1], [1.3, 1.0]);

            // Slide up animation - no spring
            const translateY = interpolate(progress, [0, 1], [-30, 0]);

            // Opacity fade in - no spring
            const opacity = interpolate(progress, [0, 1], [0, 1]);

            return (
              <span
                key={wordIndex}
                style={{
                  display: "inline-block",
                  transform: `translateY(${translateY}px) scale(${scale})`,
                  opacity: opacity,
                  marginRight:
                    lang === "en" && wordIndex < arr.length - 1
                      ? "0.5rem"
                      : "0",
                }}
              >
                {word}
              </span>
            );
          })}
        </p>
        <h1
          style={{
            fontSize: "6rem",
            lineHeight: "1",
            fontWeight: "bold",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: lang === "en" ? "1.5rem" : "0.5rem",
            margin: 0,
            marginBottom: "60px",
            padding: "0",
            textAlign: "center",
          }}
        >
          {segmentsOf(t.firstFrame.title).map((word, wordIndex) => {
            const wordDelay = wordIndex * 5; // More separated: 5 frames delay between segments

            // Keep spring animation for title - moves faster (higher stiffness)
            const wordProgress = spring({
              fps,
              frame: frame - wordDelay,
              config: { damping: 15, stiffness: 120 },
              delay: 5,
            });

            // Start large (1.5x) and shrink to normal (1.0x) with spring
            const scale = interpolate(wordProgress, [0, 1], [5, 1.0]);

            // Opacity fade in with spring
            const opacity = wordProgress;

            return (
              <span
                key={wordIndex}
                style={{
                  display: "inline-block",
                  transform: `scale(${scale})`,
                  opacity: opacity,
                }}
              >
                {word}
              </span>
            );
          })}
        </h1>
        {(t.firstFrame as { line3?: string }).line3 && (
          <p
            style={{
              fontSize: "3rem",
              fontWeight: "normal",
              whiteSpace: "pre",
              marginBottom: "20px",
              color: "#42c22f",
            }}
          >
            {segmentsOf((t.firstFrame as { line3?: string }).line3 ?? "").map(
              (word, wordIndex, arr) => {
                const wordDelay = wordIndex * 5; // 5 frames between words

                // Direct interpolation without spring for smooth shrinking
                const progress = interpolate(
                  frame - SHOW_OTHERS - wordDelay,
                  [0, 15],
                  [0, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  },
                );

                // Start large (1.3x) and shrink to normal (1.0x) - no spring
                const scale = interpolate(progress, [0, 1], [1.3, 1.0]);

                // Slide up animation - no spring
                const translateY = interpolate(progress, [0, 1], [-30, 0]);

                // Opacity fade in - no spring
                const opacity = interpolate(progress, [0, 1], [0, 1]);

                return (
                  <span
                    key={wordIndex}
                    style={{
                      display: "inline-block",
                      transform: `translateY(${translateY}px) scale(${scale})`,
                      opacity: opacity,
                      marginRight:
                        lang === "en" && wordIndex < arr.length - 1
                          ? "0.5rem"
                          : "0",
                    }}
                  >
                    {word}
                  </span>
                );
              },
            )}
          </p>
        )}
        <svg
          width="360"
          height="200"
          viewBox="0 0 200 160"
          style={{
            marginTop: "10px",
            marginBottom: "10px",
            opacity: othersOpacity,
            overflow: "visible",
          }}
        >
          <defs>
            {/* Clip the coloured sections to the card's rounded corners */}
            <clipPath id="calendarCardClip">
              <rect x="0" y="0" width="200" height="160" rx="28" />
            </clipPath>
            {/* Drop shadow that mirrors the previous boxShadow */}
            <filter
              id="calendarCardShadow"
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
            >
              <feDropShadow
                dx="0"
                dy="4"
                stdDeviation="5"
                floodColor="#000000"
                floodOpacity="0.2"
              />
            </filter>
          </defs>

          {/* Card base: rounded white card + shadow */}
          <rect
            x="0"
            y="0"
            width="200"
            height="160"
            rx="28"
            fill="#FFFFFF"
            filter="url(#calendarCardShadow)"
          />

          <g clipPath="url(#calendarCardClip)">
            {/* Top blue section — pops open from the divider (y=64) */}
            <g
              transform={`translate(0 64) scale(1 ${calendarPopProgress}) translate(0 -64)`}
            >
              <rect x="0" y="0" width="200" height="64" fill="#1877F2" />
              <text
                x="100"
                y="52"
                textAnchor="middle"
                fontSize="22"
                fontWeight="bold"
                fill="#FFFFFF"
              >
                {t.firstFrame.monthUnit}
              </text>
            </g>

            {/* Bottom white section — pops open from the divider (y=64) */}
            <g
              transform={`translate(0 64) scale(1 ${calendarPopProgress}) translate(0 -64)`}
            >
              <rect x="0" y="64" width="200" height="96" fill="#FFFFFF" />
              <text
                x="100"
                y="112"
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="84"
                fontWeight="900"
                fontFamily="sans-serif"
                fill="#333333"
              >
                22
              </text>
            </g>
          </g>

          {/* Binder rings — pop in from their base */}
          {[64, 136].map((cx) => (
            <g
              key={cx}
              transform={`translate(${cx} 30) scale(${calendarPopProgress}) translate(${-cx} -30)`}
            >
              <circle cx={cx} cy="18" r="11" fill="#FFFFFF" />
              <rect
                x={cx - 6}
                y="2"
                width="12"
                height="30"
                rx="6"
                fill="#333333"
              />
            </g>
          ))}
        </svg>
        <div
          style={{
            fontWeight: "600",
            height: "130px",
            display: "flex",
            marginTop: "60px",
            padding: "0",
            gap: lang === "en" ? "1.5rem" : "0.5rem",
            opacity: othersOpacity,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {frame < 150
            ? <div>
              {
                segmentsOfUnit(t.firstFrame.line4).map((word, wordIndex, arr) => {
                  const wordDelay = wordIndex * 3; // 6 frames between segments

                  // Spring animation for entrance like title
                  const entranceProgress = spring({
                    fps,
                    frame: frame - SHOW_OTHERS - wordDelay,
                    config: { damping: 12, stiffness: 100 },
                  });

                  // Spring animation for exit
                  const exitProgress = spring({
                    fps,
                    frame: frame - 120 - wordDelay,
                    config: { damping: 12, stiffness: 100 },
                  });

                  const wordProgress = entranceProgress - exitProgress;

                  // Scale starts large (1.4x) and shrinks to normal (1.0x) with spring
                  const scale = interpolate(wordProgress, [0, 1], [1.4, 1.0]);

                  return (
                    <span
                      key={wordIndex}
                      style={{
                        display: "inline-block",
                        fontSize: "7rem",
                        transform: `scale(${scale})`,
                        opacity: Math.max(0, wordProgress),
                        marginRight:
                          lang === "en" && wordIndex < arr.length - 1
                            ? "0.5rem"
                            : "0",
                      }}
                    >
                      {word}
                    </span>
                  );
                })
              }
            </div>
            : segmentsOf(t.firstFrame.line4Replace).map(
              (word, wordIndex, arr) => {
                const wordDelay = wordIndex * 4; // 4 frames between segments (faster for longer text)

                // Spring animation like title
                const wordProgress = spring({
                  fps,
                  frame: frame - 150 - wordDelay,
                  config: { damping: 10, stiffness: 100 },
                });

                // Scale starts large (1.3x) and shrinks to normal (1.0x) with spring
                const scale = interpolate(wordProgress, [0, 1], [2, 1.0]);

                return (
                  <span
                    key={`replacing-${wordIndex}`}
                    style={{
                      display: "inline-block",
                      fontSize: "7rem",
                      transform: `scale(${scale})`,
                      opacity: wordProgress,
                      marginRight:
                        lang === "en" && wordIndex < arr.length - 1
                          ? "0.5rem"
                          : "0",
                    }}
                  >
                    {word}
                  </span>
                );
              },
            )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export default FirstFrame;
