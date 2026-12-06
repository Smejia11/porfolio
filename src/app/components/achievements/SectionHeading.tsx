import { Typography } from "@material-tailwind/react";
import type { ComponentType } from "react";
import { LangToggle } from "./LangToggle";

// Mismo encabezado que las secciones existentes (h3 + icono), con el
// selector de idioma de las secciones nuevas a la derecha.
export function SectionHeading({
  icon: Icon,
  title,
  intro,
}: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  intro: string;
}) {
  return (
    <div className="flex w-full max-w-screen-xl flex-wrap items-center justify-between gap-4 p-10">
      <div>
        <Typography
          variant="h3"
          color="blue-gray"
          className="flex items-center gap-2 leading-none"
        >
          <Icon className="h-10 w-10 shrink-0" />
          {title}
        </Typography>
        <Typography className="mt-3 font-normal text-gray-600">
          {intro}
        </Typography>
      </div>
      <LangToggle />
    </div>
  );
}
