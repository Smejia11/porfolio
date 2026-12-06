import { aboundMe } from "./data/info";
import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Portafolio",
  description: "Portafolio personal de Santiago Abound",
  icons: {
    icon: aboundMe.srcImage, // favicon principal
    shortcut: aboundMe.srcImage,
    apple: aboundMe.srcImage,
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
