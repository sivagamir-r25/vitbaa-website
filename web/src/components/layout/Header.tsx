import { getSiteSettings } from "@/lib/api/settings";
import { getFileUrl } from "@/lib/files";
import HeaderNavigation from "./HeaderNavigation";

export default async function Header() {
  const settings = await getSiteSettings();
  return (
    <HeaderNavigation
      logoUrl={getFileUrl(settings?.logo)}
      contactEmail={settings?.contact_email?.trim() || null}
    />
  );
}
