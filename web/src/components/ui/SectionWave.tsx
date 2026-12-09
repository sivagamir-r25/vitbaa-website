export default function SectionWave({
  flip = false,
  fill,
}: {
  flip?: boolean;
  fill: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={`block h-10 w-full sm:h-14 ${flip ? "rotate-180" : ""}`}
      style={{ color: fill }}
    >
      <path
        d="M0 48c240 42 480-42 720 0s480 42 720 0v32H0z"
        fill="currentColor"
      />
    </svg>
  );
}
