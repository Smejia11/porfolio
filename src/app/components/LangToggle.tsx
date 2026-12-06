import { useLang } from "@/app/context/langContext";
import { LANGS } from "@/app/i18n/types";
import { ui } from "@/app/i18n/ui";

// Selector ES/EN. Todas las instancias comparten el mismo estado global.
export function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label={ui.langLabel[lang]}
      className="inline-flex rounded-full border border-blue-gray-100 bg-white p-1 shadow-sm"
    >
      {LANGS.map((option) => (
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
