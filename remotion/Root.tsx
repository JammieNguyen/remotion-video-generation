import { Composition } from "remotion";
// Shared SVG fill palette — must be imported here so the classes are included
// in the isolated Remotion render bundle (globals.css is not).
import "../app/fill-colors.css";
import {
  EnglishAdvertisement,
  EnglishAdvertisementProps,
} from "../app/components/composition/english-advertisement/EnglishAdvertisement";
import {
  COMPOSITION_ID,
  DURATION_IN_FRAMES,
  FPS,
  HEIGHT,
  WIDTH,
} from "./constants";

const defaultProps: EnglishAdvertisementProps = {
  lang: "en",
  character: "MALE",
  targetLevel: 97.1,
  bullishNumber: 94.0,
  turnNeutral: 92.45,
  subtitle: "",
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id={COMPOSITION_ID}
      component={EnglishAdvertisement}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={defaultProps}
    />
  );
};
