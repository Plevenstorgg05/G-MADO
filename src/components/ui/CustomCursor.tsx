"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR =
  "a, button, input, textarea, select, label, summary, [role='button'], [data-cursor='interactive']";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!finePointer || reducedMotion) {
      return;
    }

    const body = document.body;
    const dot = dotRef.current;
    const ring = ringRef.current;

    if (!dot || !ring) {
      return;
    }

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let animationFrame = 0;

    body.classList.add("custom-cursor-enabled");

    const render = () => {
      ringX += (targetX - ringX) * 0.22;
      ringY += (targetY - ringY) * 0.22;

      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(var(--cursor-scale, 1))`;

      animationFrame = window.requestAnimationFrame(render);
    };

    const move = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      body.classList.add("custom-cursor-visible");
    };

    const updateHoverState = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      body.classList.toggle(
        "custom-cursor-interactive",
        Boolean(target?.closest(INTERACTIVE_SELECTOR))
      );
    };

    const leave = () => {
      body.classList.remove("custom-cursor-visible", "custom-cursor-interactive");
    };

    const press = () => body.classList.add("custom-cursor-pressed");
    const release = () => body.classList.remove("custom-cursor-pressed");

    animationFrame = window.requestAnimationFrame(render);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", updateHoverState, { passive: true });
    window.addEventListener("pointerdown", press, { passive: true });
    window.addEventListener("pointerup", release, { passive: true });
    window.addEventListener("pointerleave", leave);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", updateHoverState);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointerleave", leave);
      body.classList.remove(
        "custom-cursor-enabled",
        "custom-cursor-visible",
        "custom-cursor-interactive",
        "custom-cursor-pressed"
      );
    };
  }, []);

  return (
    <div className="custom-cursor" aria-hidden="true">
      <div ref={ringRef} className="custom-cursor-ring">
        <span />
      </div>
      <div ref={dotRef} className="custom-cursor-dot" />
    </div>
  );
}
