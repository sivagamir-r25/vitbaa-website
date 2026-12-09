import PortalProfileForm from "@/components/portal/PortalProfileForm";

export default async function PortalProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return <PortalProfileForm initialError={error} />;
}
