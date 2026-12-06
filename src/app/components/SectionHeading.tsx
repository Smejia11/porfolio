import { Typography } from "@material-tailwind/react";
import type { ComponentType } from "react";
import { LangToggle } from "./LangToggle";

type Icon = ComponentType<{ className?: string }>;

// Encabezado de sección (h3 + icono) con el selector de idioma a la derecha.
export function SectionHeading({
  icon: Icon,
  title,
  intro,
}: {
  icon: Icon;
  title: string;
  intro?: string;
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
        {intro ? (
          <Typography className="mt-3 font-normal text-gray-600">
            {intro}
          </Typography>
        ) : null}
      </div>
      <LangToggle />
    </div>
  );
}

// Encabezado de subsección (h4 + icono), sin selector.
export function SubsectionHeading({
  icon: Icon,
  title,
  intro,
}: {
  icon: Icon;
  title: string;
  intro?: string;
}) {
  return (
    <div className="w-full max-w-screen-xl px-2 pb-6 pt-4">
      <Typography
        variant="h4"
        color="blue-gray"
        className="flex items-center gap-2 leading-none"
      >
        <Icon className="h-7 w-7 shrink-0" />
        {title}
      </Typography>
      {intro ? (
        <Typography className="mt-2 font-normal text-gray-600">
          {intro}
        </Typography>
      ) : null}
    </div>
  );
}
