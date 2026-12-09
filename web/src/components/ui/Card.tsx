import type { ReactNode } from "react";
import clsx from "clsx";

export default function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "interactive-card rounded-2xl border border-line bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-6",
        className,
      )}
    >
      {children}
    </div>
  );
}
