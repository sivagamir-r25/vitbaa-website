export function createErrorMessage(error: unknown): string {
  const status = getHttpStatus(error);
  if (status === 403 || status === 500) {
    return "This needs an approved alumni profile.";
  }
  return "Something went wrong. Please try again.";
}

function getHttpStatus(error: unknown): number | undefined {
  if (!error || typeof error !== "object") return undefined;
  const value = error as { response?: { status?: unknown }; status?: unknown };
  const status = value.response?.status ?? value.status;
  return typeof status === "number" ? status : undefined;
}
