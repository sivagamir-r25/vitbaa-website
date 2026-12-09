"use client";

import { useState, type ReactNode } from "react";
import { Plus, X } from "lucide-react";
import Card from "@/components/ui/Card";

export default function FormDisclosure({
  label,
  disabled = false,
  children,
}: {
  label: string;
  disabled?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <section>
      <button
        type="button"
        disabled={disabled}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-offset-2"
      >
        {open ? <X size={17} aria-hidden="true" /> : <Plus size={17} aria-hidden="true" />}
        {open ? "Close" : label}
      </button>
      {open && <Card className="mt-4">{children}</Card>}
    </section>
  );
}
