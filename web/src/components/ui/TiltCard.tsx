"use client";

import type { PointerEvent, ReactNode } from "react";
import { useRef } from "react";

export default function TiltCard({ children, className = "" }: {
  children: ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  function move(event: PointerEvent<HTMLDivElement>) {
    const card = cardRef.current;
    if (!card || event.pointerType !== "mouse" ||
        !window.matchMedia("(pointer: fine)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
  }

  function reset() {
    if (cardRef.current) cardRef.current.style.transform = "";
  }

  return <div ref={cardRef} className={`tilt-card ${className}`} onPointerMove={move} onPointerLeave={reset}>{children}</div>;
}
