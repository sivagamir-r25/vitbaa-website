"use client";

import { useEffect, useRef, useState } from "react";

export default function CountUp({
  to,
  suffix = "",
}: {
  to: number;
  suffix?: string;
}) {
  const elementRef = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const start = performance.now();
      const update = (now: number) => {
        const progress = Math.min((now - start) / 1200, 1);
        setValue(Math.round(to * (1 - (1 - progress) ** 3)));
        if (progress < 1) requestAnimationFrame(update);
      };
      setValue(0);
      requestAnimationFrame(update);
    }, { threshold: 0.15 });

    observer.observe(element);
    return () => observer.disconnect();
  }, [to]);

  return <span ref={elementRef}>{value}{suffix}</span>;
}
