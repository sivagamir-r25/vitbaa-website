"use client";

import FormField from "@/components/shared/FormField";
import type { RegistrationData, RegistrationErrors, UpdateRegistration } from "./RegistrationData";

export function RegistrationContactFields({
  data, errors, onChange,
}: {
  data: RegistrationData;
  errors: RegistrationErrors;
  onChange: UpdateRegistration;
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <FormField id="registerEmail" label="Email address" type="email" autoComplete="email" value={data.email} onChange={(e) => onChange("email", e.target.value)} error={errors.email} />
      <FormField id="alternateEmail" label="Alternate email (optional)" type="email" value={data.alternateEmail} onChange={(e) => onChange("alternateEmail", e.target.value)} error={errors.alternateEmail} />
      <FormField id="primaryMobile" label="Primary mobile" type="tel" autoComplete="tel" value={data.primaryMobile} onChange={(e) => onChange("primaryMobile", e.target.value)} error={errors.primaryMobile} />
      <FormField id="alternateMobile" label="Alternate mobile (optional)" type="tel" value={data.alternateMobile} onChange={(e) => onChange("alternateMobile", e.target.value)} error={errors.alternateMobile} />
    </div>
  );
}
