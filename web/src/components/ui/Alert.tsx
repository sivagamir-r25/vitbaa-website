import type { ReactNode } from "react";

const styles = {
  success: "border-emerald-200 bg-emerald-50 text-emerald-800",
  error: "border-rose-200 bg-rose-50 text-rose-800",
  info: "border-primary/15 bg-primary/5 text-primary",
};

export default function Alert({
  type,
  children,
}: {
  type: keyof typeof styles;
  children: ReactNode;
}) {
  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={`rounded-2xl border p-4 text-sm leading-6 ${styles[type]}`}
    >
      {children}
    </div>
  );
}
