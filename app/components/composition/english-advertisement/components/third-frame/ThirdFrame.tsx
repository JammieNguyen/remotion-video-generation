import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import Icon1 from "./icons/Icon1";
import { useLanguage } from "../../locales/LanguageContext";

const ThirdFrame: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, lang } = useLanguage();

  const stage3 = (
    t.thirdFrame as {
      stage3?: (typeof import("../../locales/translations").translations)["en"]["thirdFrame"]["stage3"];
    }
  ).stage3;
  const hasStage3 = !!stage3;

  const offsetX = interpolate(frame, [0, 30, 45], [-80, -80, -400], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "43%",
          transform: `translatey(-50%) translateX(${offsetX}px)`,
          display: "flex",
          flexDirection: "row", // Aligns them side-by-side. Change to "column" to stack them!
          alignItems: "center",
          justifyContent: "center",
          gap: "40px", // Adds spacing between the icon and text
          fontSize: "20rem",
          opacity: interpolate(frame, [0, 10, 140, 150], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <Icon1 />
        <p
          style={{
            fontSize: "12rem",
            fontWeight: "500",
            lineHeight: "1",
            margin: 0,
            padding: 0,
            zIndex: 10,
            opacity: interpolate(frame, [0, 30, 45], [0, 0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            fontFamily: "Roboto",
          }}
        >
          standard chartered
        </p>
      </div>
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: `translateY(-50%) translateX(-50%)`,
          width: "80%",
          textAlign: "center",
          opacity: interpolate(
            frame,
            [0, 150, 170, 260, 280],
            [0, 0, 1, 1, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            },
          ),
        }}
      >
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: "500",
            fontFamily: "Roboto, sans-serif",
            margin: 0,
            padding: 0,
            zIndex: 10,
          }}
        >
          {t.thirdFrame.extractSource}
        </h1>
      </div>
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          marginTop: "40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: interpolate(
            frame,
            hasStage3 ? [0, 260, 280, 370, 390] : [0, 260, 280, 480, 500],
            [0, 0, 1, 1, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            },
          ),
        }}
      >
        <div
          style={{
            fontSize: lang === "en" ? "1.1rem" : "0.74rem",
            fontWeight: "900",
            color: "#88b7eb",
            fontFamily: "Roboto",
            margin: 0,
            paddingLeft: 28,
            paddingRight: 28,
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
          }}
        >
          <p
            style={{
              fontSize: "1.2rem",
              fontWeight: "900",
              textAlign: "left",
              width: "100%",
            }}
          >
            {t.thirdFrame.stage2.title}
          </p>
          <p>{t.thirdFrame.stage2.line1}</p>
          <p>{t.thirdFrame.stage2.line2}</p>
          <p>{t.thirdFrame.stage2.line3}</p>
        </div>
      </div>
      {hasStage3 && (
        <div
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            marginTop: "40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: interpolate(
              frame,
              [0, 370, 390, 480, 500],
              [0, 0, 1, 1, 0],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              },
            ),
          }}
        >
          <div
            style={{
              fontSize: "1.1rem",
              fontWeight: "900",
              color: "#88b7eb",
              fontFamily: "Roboto",
              margin: 0,
              paddingLeft: 28,
              paddingRight: 28,
              zIndex: 10,
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
            }}
          >
            <p
              style={{
                fontSize: "1.2rem",
                fontWeight: "900",
                textAlign: "left",
                width: "100%",
              }}
            >
              {stage3!.sustainableInvestments.title}
            </p>
            <p>{stage3!.sustainableInvestments.content}</p>
            <p
              style={{
                fontSize: "1rem",
                fontWeight: "900",
                textAlign: "left",
                width: "100%",
              }}
            >
              {stage3!.countryOrMarketSpecificDisclosures.title}
            </p>
            <p>{stage3!.countryOrMarketSpecificDisclosures.content}</p>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export default ThirdFrame;
