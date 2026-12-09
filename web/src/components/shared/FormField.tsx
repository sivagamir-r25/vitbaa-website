import type { InputHTMLAttributes } from "react";
import clsx from "clsx";

type FormFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  id: string;
  label: string;
  error?: string;
  hint?: string;
};

export default function FormField({
  id,
  label,
  error,
  hint,
  className,
  "aria-describedby": describedBy,
  ...inputProps
}: FormFieldProps) {
  const ids = [
    describedBy,
    error && `${id}-error`,
    hint && `${id}-hint`,
  ].filter(Boolean).join(" ");

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        {...inputProps}
        aria-invalid={error ? true : inputProps["aria-invalid"]}
        aria-describedby={ids || undefined}
        className={clsx(
          "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15",
          error && "border-rose-400 focus:border-rose-500",
          className,
        )}
      />
      {error && <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-rose-600">{error}</p>}
      {hint && <p id={`${id}-hint`} className="mt-2 text-sm text-muted">{hint}</p>}
    </div>
  );
}
