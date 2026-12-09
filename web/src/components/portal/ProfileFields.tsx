"use client";

import { DEGREES } from "@/lib/degrees";

export interface ProfileFormValues {
  fullName: string;
  registrationNumber: string;
  degree: string;
  graduationYear: string;
  primaryMobile: string;
  alternateMobile: string;
  alternateEmail: string;
  currentCompany: string;
  designation: string;
  city: string;
  country: string;
  linkedinUrl: string;
}

const textFields: { key: Exclude<keyof ProfileFormValues, "degree" | "graduationYear">; label: string; required?: boolean; type?: string }[] = [
  { key: "fullName", label: "Full name", required: true },
  { key: "registrationNumber", label: "Registration number", required: true },
  { key: "primaryMobile", label: "Primary mobile", required: true, type: "tel" },
  { key: "alternateMobile", label: "Alternate mobile", type: "tel" },
  { key: "alternateEmail", label: "Alternate email", type: "email" },
  { key: "currentCompany", label: "Current company" },
  { key: "designation", label: "Designation" },
  { key: "city", label: "City" },
  { key: "country", label: "Country" },
  { key: "linkedinUrl", label: "LinkedIn profile", type: "url" },
];

export default function ProfileFields({
  values,
  onChange,
}: {
  values: ProfileFormValues;
  onChange: (key: keyof ProfileFormValues, value: string) => void;
}) {
  const fieldClass = "mt-1 min-h-11 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";
  const sections: { title: string; description: string; keys: (keyof ProfileFormValues)[] }[] = [
    { title: "Personal", description: "Your identity and primary contact details.", keys: ["fullName", "registrationNumber", "primaryMobile", "alternateMobile", "alternateEmail"] },
    { title: "Education", description: "Your VIT Bhopal course and graduation details.", keys: ["degree", "graduationYear"] },
    { title: "Professional", description: "Your current role and workplace.", keys: ["currentCompany", "designation"] },
    { title: "Contact", description: "Where you are based and how to find you professionally.", keys: ["city", "country", "linkedinUrl"] },
  ];
  return (
    <div className="space-y-7">
      {sections.map(({ title, description, keys }) => <fieldset key={title} className="space-y-4">
        <legend className="text-base font-semibold text-ink">{title}</legend>
        <p className="-mt-2 text-sm text-muted">{description}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {textFields.filter(({ key }) => keys.includes(key)).map(({ key, label, required, type }) => (
            <label key={key} className="text-sm font-medium text-ink">
              {label}{required && <span aria-hidden="true"> *</span>}
              <input required={required} type={type ?? "text"} value={values[key]} onChange={(event) => onChange(key, event.target.value)} className={fieldClass} />
            </label>
          ))}
          {title === "Education" && <>
            <label className="text-sm font-medium text-ink">Degree *
              <select required value={values.degree} onChange={(event) => onChange("degree", event.target.value)} className={fieldClass}>
                <option value="">Select your degree</option>
                {DEGREES.map((degree) => <option key={degree}>{degree}</option>)}
              </select>
            </label>
            <label className="text-sm font-medium text-ink">Graduation year *
              <input required inputMode="numeric" maxLength={4} value={values.graduationYear} onChange={(event) => onChange("graduationYear", event.target.value)} className={fieldClass} />
            </label>
          </>}
        </div>
      </fieldset>)}
    </div>
  );
}
