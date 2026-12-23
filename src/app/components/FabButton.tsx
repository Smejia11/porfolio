import React, { useRef } from "react";
import { ArrowUpIcon } from "@heroicons/react/24/outline";
import { useLang } from "../context/langContext";
import { useScrollProgress } from "../hooks/useScrollProgress";
import { ui } from "../i18n/ui";

const scrollToTop = () => {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
};

// Botón flotante para volver arriba, con un anillo que marca el avance de lectura.
const FabButton: React.FC = () => {
  const { lang } = useLang();
  const progressRef = useRef<SVGCircleElement>(null);
  useScrollProgress(progressRef);

  const label = ui.backToTop[lang];

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={label}
      title={label}
      className="fixed bottom-4 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-black text-white shadow-md dark:bg-[#1a2030] dark:text-[#e6e9ef]"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        fill="none"
        strokeWidth={3}
        className="absolute inset-0 h-full w-full -rotate-90"
      >
        <circle cx="24" cy="24" r="21" className="stroke-white/20" />
        <circle
          ref={progressRef}
          cx="24"
          cy="24"
          r="21"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1}
          strokeLinecap="round"
          opacity={0}
          className="stroke-cyan-400"
        />
      </svg>
      <ArrowUpIcon className="h-5 w-5" strokeWidth={2.5} />
    </button>
  );
};

export default FabButton;
