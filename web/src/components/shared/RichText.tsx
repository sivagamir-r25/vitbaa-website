export default function RichText({ text }: { text: string | null }) {
  if (!text?.trim()) return null;

  return (
    <div className="whitespace-pre-line text-sm leading-7 text-muted">
      {text}
    </div>
  );
}
