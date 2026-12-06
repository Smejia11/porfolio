import { useAchievementsLang } from "@/app/context/achievementsLangContext";
import { achievementsCopy, type Lang } from "@/app/data/achievements";

const options: Lang[] = ["es", "en"];

export function LangToggle() {
  const { lang, setLang } = useAchievementsLang();
  return (
    <div
      role="group"
      aria-label={achievementsCopy.langLabel[lang]}
      className="inline-flex rounded-full border border-blue-gray-100 bg-white p-1 shadow-sm"
    >
      {options.map((option) => (
        <button
          key={option}
          type="button"
          lang={option}
          aria-pressed={lang === option}
          onClick={() => setLang(option)}
          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide transition-colors ${
            lang === option
              ? "bg-blue-gray-900 text-white"
              : "text-blue-gray-600 hover:text-blue-gray-900"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
