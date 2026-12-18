"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type HeroGlowProps = {
  /** Size and position of the glow inside the hero. */
  className: string;
  /** Colour and drift animation of the glow itself. */
  glowClassName: string;
  /** How far (px) it leans with the pointer; negative moves away for depth. */
  strength?: number;
};

/** Background glow that drifts on its own and leans gently with the pointer. */
export function HeroGlow({ className, glowClassName, strength = 80 }: HeroGlowProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const area = el?.parentElement;
    if (!el || !area || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = area.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `translate3d(${x * strength}px, ${y * strength * 0.6}px, 0)`;
      });
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      el.style.transform = "";
    };

    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", reset);
    };
  }, [strength]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute transition-transform duration-700 ease-out",
        className,
      )}
    >
      <div className={cn("size-full rounded-full blur-3xl will-change-transform", glowClassName)} />
    </div>
  );
}
