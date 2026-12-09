"use client";

import FormField from "@/components/shared/FormField";
import type { RegistrationData, RegistrationErrors, UpdateRegistration } from "./RegistrationData";

export function RegistrationPasswordFields({
  data, errors, onChange,
}: {
  data: RegistrationData;
  errors: RegistrationErrors;
  onChange: UpdateRegistration;
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <FormField id="registerPassword" label="Password" type="password" autoComplete="new-password" value={data.password} onChange={(e) => onChange("password", e.target.value)} error={errors.password} hint="Use at least 8 characters." />
      <FormField id="confirmPassword" label="Confirm password" type="password" autoComplete="new-password" value={data.confirmPassword} onChange={(e) => onChange("confirmPassword", e.target.value)} error={errors.confirmPassword} />
    </div>
  );
}
