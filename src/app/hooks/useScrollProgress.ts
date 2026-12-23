import { type RefObject, useEffect } from "react";

// Dibuja en un <circle pathLength={1}> cuánto se ha recorrido de la página (0 a 1).
// Escribe directo en el SVG para no volver a renderizar React en cada scroll.
export const useScrollProgress = (
  circleRef: RefObject<SVGCircleElement | null>
) => {
  useEffect(() => {
    let frame = 0;

    const draw = () => {
      frame = 0;
      const circle = circleRef.current;
      if (!circle) return;
      const { scrollHeight, clientHeight } = document.documentElement;
      const max = scrollHeight - clientHeight;
      const progress =
        max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      circle.style.strokeDashoffset = String(1 - progress);
      // Con extremos redondeados, un trazo de longitud 0 se vería como un punto.
      circle.style.opacity = progress > 0 ? "1" : "0";
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // El alto de la página cambia al cargar imágenes o al cambiar de idioma.
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
    };
  }, [circleRef]);
};
