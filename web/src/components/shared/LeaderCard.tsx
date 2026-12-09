import Card from "@/components/ui/Card";
import ContentImage from "@/components/shared/ContentImage";
import type { Leader } from "@/lib/api/leadership";

export default function LeaderCard({ leader }: { leader: Leader }) {
  const initials = leader.name
    .split(" ")
    .map((part) => part[0])
    .slice(-2)
    .join("");

  return (
    <Card>
      {leader.photoUrl ? (
        <ContentImage
          src={leader.photoUrl}
          alt={leader.name}
          className="aspect-square w-24 rounded-full"
          sizes="96px"
        />
      ) : (
        <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
          {initials}
        </div>
      )}
      <h2 className="mt-4 line-clamp-2 text-lg font-semibold text-ink">{leader.name}</h2>
      <p className="mt-1 line-clamp-2 text-sm font-medium text-primary">{leader.role}</p>
      {leader.bio && (
        <p className="mt-3 line-clamp-4 text-sm leading-6 text-muted">{leader.bio}</p>
      )}
      {leader.email && (
        <a
          href={`mailto:${leader.email}`}
          className="mt-3 inline-flex min-h-11 items-center break-all text-sm text-primary hover:text-primary-dark"
        >
          {leader.email}
        </a>
      )}
    </Card>
  );
}
