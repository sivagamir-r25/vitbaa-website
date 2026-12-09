type DirectusError = {
  errors?: Array<{
    message?: string;
    extensions?: { code?: string };
  }>;
  message?: string;
};

function describe(error: unknown): { code: string; message: string } {
  if (!error || typeof error !== "object") return { code: "", message: "" };
  const directusError = error as DirectusError;
  const detail = directusError.errors?.[0];
  return {
    code: detail?.extensions?.code ?? "",
    message: `${detail?.message ?? ""} ${directusError.message ?? ""}`.toLowerCase(),
  };
}

export function loginErrorMessage(error: unknown): string {
  const detail = describe(error);
  if (detail.code === "INVALID_CREDENTIALS" || detail.message.includes("invalid credentials")) {
    return "The email or password is incorrect.";
  }
  if (detail.code === "TOO_MANY_REQUESTS" || detail.message.includes("too many")) {
    return "Too many sign-in attempts. Please wait a while and try again.";
  }
  return "We couldn’t sign you in. Please try again.";
}

export function registrationErrorMessage(error: unknown): string {
  const detail = describe(error);
  if (
    detail.code === "RECORD_NOT_UNIQUE" ||
    detail.message.includes("already exists") ||
    detail.message.includes("unique")
  ) {
    return "An account with this email already exists. Try signing in instead.";
  }
  return "We couldn’t create your account. Please check your details and try again.";
}
