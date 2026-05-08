import { useEffect, useRef } from "react";

/**
 * Fixed atmospheric background — gradient haze, grid, noise, and three colored
 * orbs that drift with the cursor and parallax with scroll. Class names match
 * the new gold/blue/magenta theme tokens.
 */
export function Atmosphere() {
  const goldRef = useRef<HTMLDivElement>(null);
  const blueRef = useRef<HTMLDivElement>(null);
  const magentaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Skip the RAF loop on touch devices — there's no cursor to react to and the
    // orbs already cost real GPU time on low-end phones.
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const orbs = [goldRef.current, blueRef.current, magentaRef.current].filter(Boolean) as HTMLDivElement[];
    let mx = 0, my = 0, cx = 0, cy = 0, sy = 0, raf = 0;
    const onMove = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => { sy = window.scrollY; };
    const tick = () => {
      cx += (mx - cx) * 0.06;
      cy += (my - cy) * 0.06;
      orbs.forEach((o, i) => {
        const f = (i + 1) * 22;
        o.style.transform = `translate(${cx * f}px, ${cy * f + sy * (0.05 + i * 0.025)}px)`;
      });
      raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <div className="bg-atmosphere" aria-hidden />
      <div className="bg-grid" aria-hidden />
      <div className="bg-noise" aria-hidden />
      <div ref={goldRef}    className="bg-orb gold"    aria-hidden />
      <div ref={blueRef}    className="bg-orb blue"    aria-hidden />
      <div ref={magentaRef} className="bg-orb magenta" aria-hidden />
    </>
  );
}
