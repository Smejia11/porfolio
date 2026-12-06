import { createContext, FC, ReactNode, useContext, useState } from "react";
import type { Lang } from "@/app/data/achievements";

// Idioma de las secciones "Certificaciones" y "Proyectos open source".
// El resto del sitio sigue en español: este estado no lo afecta.
interface AchievementsLangContextProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const AchievementsLangContext = createContext<
  AchievementsLangContextProps | undefined
>(undefined);

export const AchievementsLangProvider: FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [lang, setLang] = useState<Lang>("es");
  return (
    <AchievementsLangContext.Provider value={{ lang, setLang }}>
      {children}
    </AchievementsLangContext.Provider>
  );
};

export const useAchievementsLang = () => {
  const context = useContext(AchievementsLangContext);
  if (!context) {
    throw new Error(
      "useAchievementsLang must be used within an AchievementsLangProvider"
    );
  }
  return context;
};
