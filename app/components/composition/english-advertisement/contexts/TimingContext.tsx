import React, { createContext, useContext } from "react";

interface TimingConfig {
  firstFrameStart: number;
  firstFrameDuration: number;
  secondFrameStart: number;
  secondFrameDuration: number;
  thirdFrameStart: number;
  thirdFrameDuration: number;
}

interface TimingContextType {
  timingConfig: TimingConfig;
}

const TimingContext = createContext<TimingContextType | undefined>(undefined);

export const TimingProvider: React.FC<{
  children: React.ReactNode;
  timingConfig: TimingConfig;
}> = ({ children, timingConfig }) => {
  return (
    <TimingContext.Provider value={{ timingConfig }}>
      {children}
    </TimingContext.Provider>
  );
};

export const useTiming = (): TimingContextType => {
  const context = useContext(TimingContext);
  if (context === undefined) {
    throw new Error("useTiming must be used within a TimingProvider");
  }
  return context;
};
