import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Santiago Mejia Oquendo · Backend Node.js / NestJS",
  description:
    "Ingeniero de desarrollo con más de 5 años en backend Node.js y full stack MERN. Proyectos open source, experiencia y certificaciones.",
  // Logo SM: SVG para navegadores modernos, PNG como respaldo y para iOS.
  icons: {
    icon: [
      { url: "/sm.svg", type: "image/svg+xml" },
      { url: "/icon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
};
const themeScript = `(function(){try{var t=localStorage.getItem("portfolio-theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark")}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        {/* Aplica el tema antes de pintar para evitar un destello claro. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
