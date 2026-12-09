"use client";

import type { PointerEvent, ReactNode } from "react";
import { useRef } from "react";

export default function Magnetic({ children, className = "" }: {
  children: ReactNode;
  className?: string;
}) {
  const itemRef = useRef<HTMLDivElement>(null);

  function move(event: PointerEvent<HTMLDivElement>) {
    const item = itemRef.current;
    if (!item || event.pointerType !== "mouse" ||
        !window.matchMedia("(pointer: fine)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = item.getBoundingClientRect();
    const x = (event.clientX - bounds.left - bounds.width / 2) * 0.08;
    const y = (event.clientY - bounds.top - bounds.height / 2) * 0.08;
    item.style.transform = `translate(${x}px, ${y}px)`;
  }

  function reset() {
    if (itemRef.current) itemRef.current.style.transform = "";
  }

  return <div ref={itemRef} className={`magnetic-item inline-flex ${className}`} onPointerMove={move} onPointerLeave={reset}>{children}</div>;
}
