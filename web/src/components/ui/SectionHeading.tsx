import clsx from "clsx";

export default function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  className,
  level = 2,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  className?: string;
  level?: 1 | 2;
}) {
  const Heading = level === 1 ? "h1" : "h2";

  return (
    <header
      className={clsx(
        "section-heading",
        align === "center" && "text-center",
        className,
      )}
    >
      <p className="section-eyebrow">{eyebrow}</p>
      <Heading className="section-title">{title}</Heading>
      {text && <p className="section-description">{text}</p>}
    </header>
  );
}
