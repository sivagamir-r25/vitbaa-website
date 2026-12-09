"use client";

import FormField from "@/components/shared/FormField";
import { DEGREES } from "@/lib/degrees";
import type { RegistrationData, RegistrationErrors, UpdateRegistration } from "./RegistrationData";

export function RegistrationIdentityFields({
  data, errors, onChange,
}: {
  data: RegistrationData;
  errors: RegistrationErrors;
  onChange: UpdateRegistration;
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <FormField id="fullName" label="Full name" autoComplete="name" value={data.fullName} onChange={(e) => onChange("fullName", e.target.value)} error={errors.fullName} className="sm:col-span-2" />
      <FormField id="registrationNumber" label="Registration number" value={data.registrationNumber} onChange={(e) => onChange("registrationNumber", e.target.value)} error={errors.registrationNumber} />
      <div>
        <label htmlFor="degree" className="mb-2 block text-sm font-medium text-ink">Degree</label>
        <select id="degree" value={data.degree} onChange={(e) => onChange("degree", e.target.value)} aria-invalid={Boolean(errors.degree)} className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/15">
          <option value="">Select your degree</option>
          {DEGREES.map((degree) => <option key={degree}>{degree}</option>)}
        </select>
        {errors.degree && <p role="alert" className="mt-2 text-sm text-rose-600">{errors.degree}</p>}
      </div>
      <FormField id="graduationYear" label="Graduation year" inputMode="numeric" maxLength={4} value={data.graduationYear} onChange={(e) => onChange("graduationYear", e.target.value.replace(/\D/g, ""))} error={errors.graduationYear} />
    </div>
  );
}
