import Link from "next/link";
import Alert from "@/components/ui/Alert";

export default function PortalFeatureNotice({ title }: { title: string }) {
  return (
    <section className="space-y-5">
      <header>
        <h1 className="text-2xl font-semibold text-ink">{title}</h1>
        <p className="mt-1 text-sm text-muted">VITBAA alumni portal</p>
      </header>
      <Alert type="info">
        This feature is not connected yet because its Directus data fields are
        not configured in this application. No sample or placeholder records
        are shown. For assistance, visit <Link href="/contact" className="font-semibold underline">Contact</Link>.
      </Alert>
    </section>
  );
}
