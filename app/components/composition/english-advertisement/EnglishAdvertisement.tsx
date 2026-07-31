import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import * as XLSX from "xlsx";
import FirstFrame from "./components/first-frame/FirstFrame";
import SecondFrame from "./components/second-frame/SecondFrame";
import ThirdFrame from "./components/third-frame/ThirdFrame";
import { LanguageProvider } from "./locales/LanguageContext";
import { useLanguage } from "./locales/LanguageContext";
import { Language } from "./locales/translations";

// Props interface with new optional fields
export interface EnglishAdvertisementProps {
  lang?: Language;
  character?: "MALE" | "FEMALE";
  targetLevel?: number;
  bullishNumber?: number;
  turnNeutral?: number;
  subtitle?: string;
  // Optional caller-provided audio playlist (src + subtitle per clip).
  // Falls back to the built-in `audioList` when omitted.
  audioList?: AudioItem[];
}

// Audio playlist for the second frame. The messages are shown as subtitles
// while the corresponding audio plays. Moved here from SecondFrame so the
// total playlist length can drive the second frame's duration.
export type AudioItem = { src: string; message: string };

export const audioList: AudioItem[] = [
  {
    src: "https://scbfx.wealthcx.com/audio/202606260_tc_msg2.mp3",
    message:
      "We propose the view of bullish NZD/JPY because New Zealand's inflation exceeded forecasts at 3.1% y/y, boosting July rate hike \nexpectations while Bank of Japan may maintain unchanged policy due to Iran conflict uncertainties.",
  },
  {
    src: "https://scbfx.wealthcx.com/audio/202606260_en_msg1B.mp3",
    message:
      "The combination of potential New Zealand rate increases and Japan's cautious monetary stance creates favorable conditions, \nwith a break above 95 likely testing 97.1.",
  },
  {
    src: "https://scbfx.wealthcx.com/audio/202606260_en_msg1B.mp3",
    message:
      "We propose turning bullish on NZD vs. JPY at 94.00 with a target level of 97.10. We would turn neutral if NZD/JPY pair falls to \n92.45.",
  },
];

const BackgroundVideoSrc = staticFile('background_still.png');

// Fixed lengths for the intro and outro frames (in frames)
const FIRST_FRAME_START = -5;
const FIRST_FRAME_DURATION = 250;
const SECOND_FRAME_START = 235;
const THIRD_FRAME_DURATION = 1000;
// Fallback used until the audio durations have been measured
const DEFAULT_SECOND_FRAME_DURATION = 1280;

// Inner component consumes the context for the header bar
const Header: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const { t, lang } = useLanguage();

  const opacity = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(frame, [0, 25], [-72, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const segmentsOf = (text: string) =>
    lang === "en"
      ? text.replace(/\s+/g, " ").trim().split(" ")
      : Array.from(text.replace(/\s+/g, "").trim());

  return (
    <div
      style={{
        zIndex: 20,
        width: "100%",
        height: "72px",
        display: "flex",
        backgroundColor: "#0c55a9",
        color: "white",
        fontSize: "24px",
        fontWeight: "500",
        paddingTop: "20px",
        paddingLeft: "40px",
        paddingRight: "40px",
        textAlign: "center",
        alignItems: "center",
        justifyContent: "center",
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          height: "12px",
          backgroundColor: "#15e64c",
          width: `${(frame / durationInFrames) * 100}%`,
        }}
      />
      <p style={{ margin: 0, padding: 0 }}>
        {segmentsOf(t.header).map((word, wordIndex, arr) => {
          const wordDelay = fps + wordIndex * 0.2;
          const wordOpacity = interpolate(
            frame - wordDelay,
            [0, 10],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            },
          );

          return (
            <span
              key={wordIndex}
              style={{
                display: "inline-block",
                opacity: wordOpacity,
                marginRight:
                  lang === "en" && wordIndex < arr.length - 1
                    ? "0.35rem"
                    : "0",
              }}
            >
              {word}
            </span>
          );
        })}
      </p>
    </div>
  );
};

export const EnglishAdvertisement: React.FC<EnglishAdvertisementProps> = ({
  lang = "en",
  targetLevel = 1.354,
  bullishNumber = 1.301,
  turnNeutral = 1.375,
  audioList: audioListProp,
}) => {
  const { fps } = useVideoConfig();

  // Use the caller-provided playlist when available, otherwise the default.
  const resolvedAudioList =
    audioListProp && audioListProp.length > 0 ? audioListProp : audioList;
  // Stable key so the measurement effect re-runs when the sources change.
  const audioKey = resolvedAudioList.map((audio) => audio.src).join("|");

  // Per-audio durations in frames (null until measured)
  const [audioFrameDurations, setAudioFrameDurations] = useState<
    number[] | null
  >(null);

  // Measure the duration of every audio clip and convert to frames.
  useEffect(() => {
    const handle = delayRender("Measuring audio durations for second frame");
    let cancelled = false;

    (async () => {
      try {
        const seconds = await Promise.all(
          resolvedAudioList.map((audio) =>
            getAudioDurationInSeconds(audio.src),
          ),
        );
        if (!cancelled) {
          setAudioFrameDurations(seconds.map((s) => Math.ceil(s * fps)));
        }
      } catch (error) {
        console.error("Failed to measure audio durations:", error);
        // Falls back to DEFAULT_SECOND_FRAME_DURATION below
      } finally {
        continueRender(handle);
      }
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audioKey, fps]);

  // Second frame length = total length of all audio clips (falls back to a
  // default until the durations are measured). First and third frames stay
  // at their fixed lengths.
  const secondFrameDuration = audioFrameDurations
    ? audioFrameDurations.reduce((total, d) => total + d, 0)
    : DEFAULT_SECOND_FRAME_DURATION;

  const timingConfig = {
    firstFrameStart: FIRST_FRAME_START,
    firstFrameDuration: FIRST_FRAME_DURATION,
    secondFrameStart: SECOND_FRAME_START,
    secondFrameDuration,
    // Third frame follows the second, keeping the original 5-frame overlap
    thirdFrameStart: SECOND_FRAME_START + secondFrameDuration - 5,
    thirdFrameDuration: THIRD_FRAME_DURATION,
  };

  // Read Excel file using SheetJS
  useEffect(() => {
    const loadExcelFile = async () => {
      try {
        // Fetch the Excel file from public directory
        const response = await fetch(
          staticFile("SCB CN High Conviction Idea Example File.xlsx"),
        );
        const arrayBuffer = await response.arrayBuffer();

        // Parse the Excel file
        const workbook = XLSX.read(arrayBuffer, { type: "array" });

        // Get all worksheet names
        const sheetNames = workbook.SheetNames;
        console.log("Excel file worksheets:", sheetNames);

        // Process each worksheet
        sheetNames.forEach((sheetName) => {
          const worksheet = workbook.Sheets[sheetName];

          // Convert worksheet to JSON
          const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
          console.log(`Worksheet "${sheetName}" data:`, jsonData);

          // Also convert to JSON with headers
          const jsonDataWithHeaders = XLSX.utils.sheet_to_json(worksheet);
          console.log(
            `Worksheet "${sheetName}" with headers:`,
            jsonDataWithHeaders,
          );
        });
      } catch (error) {
        console.error("Error reading Excel file:", error);
      }
    };

    loadExcelFile();
  }, []);
  return (
    <LanguageProvider lang={lang}>
      <AbsoluteFill
        style={{
          background: "linear-gradient(90deg, #010d73, #0c55a9)",
          color: "white",
          fontFamily: "'Noto Sans SC', sans-serif",
        }}
      >
        <Header />
        <Img style={{ height: "100%", position: "absolute", top: 0, left: 0, objectFit: "cover" }} src={BackgroundVideoSrc} />

        <Sequence
          durationInFrames={timingConfig.firstFrameDuration}
          from={timingConfig.firstFrameStart}
          style={{ position: "relative" }}
        >
          <FirstFrame />
        </Sequence>
        <Sequence
          from={timingConfig.secondFrameStart}
          durationInFrames={timingConfig.secondFrameDuration}
        >
          <SecondFrame
            audioList={resolvedAudioList}
            audioFrameDurations={audioFrameDurations}
            secondFrameDuration={secondFrameDuration}
            targetLevel={targetLevel}
            bullishNumber={bullishNumber}
            turnNeutral={turnNeutral}
          />
        </Sequence>
        <Sequence
          from={timingConfig.thirdFrameStart}
          durationInFrames={timingConfig.thirdFrameDuration}
        >
          <ThirdFrame />
        </Sequence>
      </AbsoluteFill>
    </LanguageProvider>
  );
};
