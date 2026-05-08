import { useEffect, useRef, useState } from "react";

/**
 * Custom cursor — three layers:
 *   1. <canvas> trailing a fading golden thread along the cursor's recent path
 *   2. A needle SVG at the cursor tip, rotated to follow direction of motion
 *   3. A halo ring that scales / shifts colour over interactive elements
 *
 * Disabled on touch / coarse pointer devices.
 */
export function Cursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const needleRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(true);
  const [hoverKind, setHoverKind] = useState<"" | "link" | "drag" | "swap">("");
  const [hoverLabel, setHoverLabel] = useState("");

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      setEnabled(false);
      return;
    }
    document.documentElement.style.cursor = "none";
    return () => { document.documentElement.style.cursor = ""; };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const halo = haloRef.current!;
    const needle = needleRef.current!;
    const label = labelRef.current!;

    let dpr = window.devicePixelRatio || 1;
    const resize = () => {
      dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let cx = mx, cy = my, lx = mx, ly = my;
    let raf = 0;

    type Point = { x: number; y: number; t: number };
    const trail: Point[] = [];
    const TRAIL_MS = 480;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      trail.push({ x: mx, y: my, t: performance.now() });
    };
    const tick = () => {
      // Smooth chase (lerp)
      cx += (mx - cx) * 0.35;
      cy += (my - cy) * 0.35;

      // Determine direction from last frame to rotate the needle
      const dx = cx - lx;
      const dy = cy - ly;
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      lx = cx; ly = cy;

      needle.style.transform = `translate(${cx}px, ${cy}px) translate(-2px, -2px) rotate(${angle + 45}deg)`;
      halo.style.transform   = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      label.style.transform  = `translate(${cx + 22}px, ${cy + 14}px)`;

      // Cull old trail points
      const now = performance.now();
      while (trail.length && now - trail[0].t > TRAIL_MS) trail.shift();

      // Re-draw trail
      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
      if (trail.length > 1) {
        for (let i = 1; i < trail.length; i++) {
          const p0 = trail[i - 1], p1 = trail[i];
          const age = (now - p1.t) / TRAIL_MS;
          const alpha = (1 - age) * 0.85;
          const w = 1.2 + (1 - age) * 1.4;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(206, 166, 96, ${alpha})`;
          ctx.lineWidth = w;
          ctx.lineCap = "round";
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
      }

      raf = requestAnimationFrame(tick);
    };
    tick();

    const interactive = "a, button, .btn, .card, .product, .collection__card, .filter-pill, .info-card, input, textarea, select, .theme-toggle, [data-cursor]";
    const onOver = (e: Event) => {
      const target = (e.target as HTMLElement | null)?.closest(interactive) as HTMLElement | null;
      if (!target) return;
      const cursorAttr = target.getAttribute("data-cursor");
      const labelAttr = target.getAttribute("data-cursor-label") || "";
      if (cursorAttr === "drag")      setHoverKind("drag");
      else if (cursorAttr === "swap") setHoverKind("swap");
      else                            setHoverKind("link");
      setHoverLabel(labelAttr);
    };
    const onOut = (e: Event) => {
      const target = (e.target as HTMLElement | null)?.closest(interactive);
      if (!target) return;
      setHoverKind("");
      setHoverLabel("");
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <canvas ref={canvasRef} className="cursor-canvas" aria-hidden />
      <div ref={haloRef} className={`cursor-halo${hoverKind ? ` is-${hoverKind}` : ""}`} aria-hidden />
      <div ref={needleRef} className="cursor-needle" aria-hidden>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
          {/* Needle eye */}
          <circle cx="3.5" cy="3.5" r="1.6" stroke="currentColor" strokeWidth="0.9" />
          {/* Needle shaft */}
          <line x1="5" y1="5" x2="19" y2="19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          {/* Needle tip */}
          <path d="M19 19 L21 21 L20 17 Z" fill="currentColor" />
        </svg>
      </div>
      <div ref={labelRef} className={`cursor-label${hoverLabel ? " is-on" : ""}`} aria-hidden>{hoverLabel}</div>
    </>
  );
}
