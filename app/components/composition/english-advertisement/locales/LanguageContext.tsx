import React, { createContext, useContext } from "react";
import { Language, translations } from "./translations";

type LanguageContextValue = {
  lang: Language;
  t: (typeof translations)[Language];
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  t: translations["en"],
});

export const LanguageProvider: React.FC<{
  lang: Language;
  children: React.ReactNode;
}> = ({ lang, children }) => {
  const t = translations[lang] ?? translations["en"];
  return (
    <LanguageContext.Provider value={{ lang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextValue => {
  return useContext(LanguageContext);
};
