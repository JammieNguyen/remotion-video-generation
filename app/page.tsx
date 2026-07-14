"use client";

import { useRef, useState } from "react";
import { Player } from "@remotion/player";
import {
  AudioItem,
  EnglishAdvertisement,
  EnglishAdvertisementProps,
} from "./components/composition/english-advertisement/EnglishAdvertisement";

const DEFAULT_AUDIO_LIST: AudioItem[] = [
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

export default function Home() {
  const [formData, setFormData] = useState<EnglishAdvertisementProps>({
    lang: "en",
    character: "MALE",
    targetLevel: 97.1,
    bullishNumber: 94.0,
    turnNeutral: 92.45,
    audioList: DEFAULT_AUDIO_LIST,
  });

  const [videoProps, setVideoProps] = useState<EnglishAdvertisementProps>({
    lang: "en",
    character: "MALE",
    targetLevel: 97.1,
    bullishNumber: 94.0,
    turnNeutral: 92.45,
    audioList: DEFAULT_AUDIO_LIST,
  });

  const [isRendering, setIsRendering] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setVideoProps(formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]:
        name === "targetLevel" ||
        name === "bullishNumber" ||
        name === "turnNeutral"
          ? parseFloat(value)
          : value,
    });
  };

  const handleAudioChange = (
    index: number,
    field: keyof AudioItem,
    value: string,
  ) => {
    setFormData((prev) => {
      const list = [...(prev.audioList ?? DEFAULT_AUDIO_LIST)];
      list[index] = { ...list[index], [field]: value };
      return { ...prev, audioList: list };
    });
  };

  const handleRender = async () => {
    setIsRendering(true);
    const controller = new AbortController();
    abortControllerRef.current = controller;
    try {
      const response = await fetch("/api/render", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(videoProps),
        signal: controller.signal,
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new Error(
          errorBody.error || `Render failed (${response.status})`,
        );
      }

      // The route streams back an MP4 file; download it in the browser.
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "advertisement.mp4";
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (error) {
      // Aborted by the user via the Stop button — not an error.
      if (error instanceof DOMException && error.name === "AbortError") {
        console.info("Render/download cancelled by user.");
      } else {
        console.error("Error rendering video:", error);
        alert(
          `Error rendering video: ${
            error instanceof Error ? error.message : "Please try again."
          }`,
        );
      }
    } finally {
      abortControllerRef.current = null;
      setIsRendering(false);
    }
  };

  const handleStop = () => {
    abortControllerRef.current?.abort();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-900 dark:to-black py-12 px-4">
      <main className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2 text-zinc-900 dark:text-zinc-50">
          FX Advertisement Video Generator
        </h1>
        <p className="text-center text-zinc-600 dark:text-zinc-400 mb-12">
          Customize your financial video parameters and see the result in
          real-time
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-semibold mb-6 text-zinc-900 dark:text-zinc-50">
              Video Parameters
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="lang"
                  className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2"
                >
                  Language
                </label>
                <select
                  id="lang"
                  name="lang"
                  value={formData.lang}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                >
                  <option value="en">English</option>
                  <option value="tc">Traditional Chinese</option>
                  <option value="cn">Simplified Chinese</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="character"
                  className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2"
                >
                  Voice Character
                </label>
                <select
                  id="character"
                  name="character"
                  value={formData.character}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                >
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="targetLevel"
                  className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2"
                >
                  Target Level
                </label>
                <input
                  type="number"
                  id="targetLevel"
                  name="targetLevel"
                  step="0.01"
                  value={formData.targetLevel}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="97.10"
                />
              </div>

              <div>
                <label
                  htmlFor="bullishNumber"
                  className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2"
                >
                  Bullish Number
                </label>
                <input
                  type="number"
                  id="bullishNumber"
                  name="bullishNumber"
                  step="0.01"
                  value={formData.bullishNumber}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="94.00"
                />
              </div>

              <div>
                <label
                  htmlFor="turnNeutral"
                  className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2"
                >
                  Turn Neutral
                </label>
                <input
                  type="number"
                  id="turnNeutral"
                  name="turnNeutral"
                  step="0.01"
                  value={formData.turnNeutral}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="92.45"
                />
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Audio Clips & Subtitles
                </label>
                {(formData.audioList ?? []).map((audio, index) => (
                  <div
                    key={index}
                    className="space-y-2 rounded-lg border border-zinc-200 dark:border-zinc-700 p-4"
                  >
                    <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                      Clip {index + 1}
                    </p>
                    <input
                      type="url"
                      value={audio.src}
                      onChange={(e) =>
                        handleAudioChange(index, "src", e.target.value)
                      }
                      placeholder="https://.../audio.mp3"
                      className="w-full px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-50 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                    <textarea
                      value={audio.message}
                      onChange={(e) =>
                        handleAudioChange(index, "message", e.target.value)
                      }
                      placeholder="Subtitle text shown while this clip plays"
                      rows={3}
                      className="w-full px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-50 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                ))}
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-lg hover:shadow-xl"
              >
                Update Preview
              </button>
            </form>
          </div>

          {/* Player Section */}
          <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-semibold mb-6 text-zinc-900 dark:text-zinc-50">
              Video Preview
            </h2>
            <div className="rounded-lg overflow-hidden shadow-lg mb-6">
              <Player
                component={EnglishAdvertisement}
                inputProps={videoProps}
                durationInFrames={1990}
                fps={30}
                compositionWidth={1920}
                compositionHeight={1080}
                style={{
                  width: "100%",
                  aspectRatio: "16/9",
                }}
                controls
                loop
              />
            </div>

            {isRendering ? (
              <button
                onClick={handleStop}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-lg hover:shadow-xl mb-4"
              >
                Stop Download
              </button>
            ) : (
              <button
                onClick={handleRender}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-lg hover:shadow-xl mb-4"
              >
                Download Video
              </button>
            )}

            <div className="p-4 bg-zinc-100 dark:bg-zinc-700 rounded-lg">
              <h3 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                Current Settings:
              </h3>
              <ul className="text-sm text-zinc-600 dark:text-zinc-400 space-y-1">
                <li>
                  <span className="font-medium">Language:</span>{" "}
                  {videoProps.lang?.toUpperCase()}
                </li>
                <li>
                  <span className="font-medium">Character:</span>{" "}
                  {videoProps.character}
                </li>
                <li>
                  <span className="font-medium">Target Level:</span>{" "}
                  {videoProps.targetLevel}
                </li>
                <li>
                  <span className="font-medium">Bullish Number:</span>{" "}
                  {videoProps.bullishNumber}
                </li>
                <li>
                  <span className="font-medium">Turn Neutral:</span>{" "}
                  {videoProps.turnNeutral}
                </li>
                <li>
                  <span className="font-medium">Duration:</span> ~66 seconds
                  (1990 frames at 30fps)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
