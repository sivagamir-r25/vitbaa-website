export type FileUrlParams = Record<
  string,
  string | number | boolean | null | undefined
>;

export function getFileUrl(
  id: string | null | undefined,
  params?: FileUrlParams,
): string | null {
  if (!id) {
    return null;
  }

  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params ?? {})) {
    if (value !== null && value !== undefined) {
      searchParams.set(key, String(value));
    }
  }

  const query = searchParams.toString();
  return `${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${id}${
    query ? `?${query}` : ""
  }`;
}
