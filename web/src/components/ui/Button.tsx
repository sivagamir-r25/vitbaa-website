import type { MouseEventHandler, ReactNode } from "react";
import Link from "next/link";
import clsx from "clsx";

type SharedProps = {
  children: ReactNode;
  variant?: "primary" | "outline";
  className?: string;
};

type ButtonProps = SharedProps &
  (
    | { href: string; target?: string; rel?: string }
    | {
        href?: never;
        type?: "button" | "submit" | "reset";
        disabled?: boolean;
        onClick?: MouseEventHandler<HTMLButtonElement>;
        title?: string;
      }
  );

const variants = {
  primary: "bg-primary text-white hover:bg-primary-dark",
  outline: "border border-line bg-white text-primary hover:border-primary",
};

export default function Button(props: ButtonProps) {
  const className = clsx(
    "inline-flex min-h-11 items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60",
    variants[props.variant ?? "primary"],
    props.className,
  );

  if (props.href !== undefined) {
    return (
      <Link
        href={props.href}
        target={props.target}
        rel={props.rel}
        className={className}
      >
        {props.children}
      </Link>
    );
  }

  return (
    <button
      type={props.type}
      disabled={props.disabled}
      onClick={props.onClick}
      title={props.title}
      className={className}
    >
      {props.children}
    </button>
  );
}
