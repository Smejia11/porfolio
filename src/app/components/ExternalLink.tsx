import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import type { ReactNode } from "react";

// Mismo estilo que los enlaces de la línea de tiempo de experiencia.
export function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 rounded-full border border-blue-gray-100 px-3 py-1 text-xs font-medium text-blue-gray-700 transition-colors hover:border-blue-gray-300 hover:text-blue-gray-900"
    >
      <ArrowTopRightOnSquareIcon className="h-3 w-3 shrink-0" />
      {children}
    </a>
  );
}
