import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import { useLang } from "../context/langContext";
import { ui } from "../i18n/ui";

export const THEME_STORAGE_KEY = "portfolio-theme";

// Botón flotante de modo claro/oscuro. El tema inicial lo aplica un script
// en layout.tsx antes de pintar (preferencia guardada o la del sistema).
export default function ThemeToggle() {
  const { lang } = useLang();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
    setDark(next);
  };

  const label = dark ? ui.theme.toLight[lang] : ui.theme.toDark[lang];

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      aria-pressed={dark}
      title={label}
      className="fixed bottom-20 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-black text-white shadow-md transition-colors dark:bg-cyan-400 dark:text-[#0a0d14]"
    >
      {dark ? (
        <SunIcon className="h-6 w-6" strokeWidth={2} />
      ) : (
        <MoonIcon className="h-6 w-6" strokeWidth={2} />
      )}
    </button>
  );
}
