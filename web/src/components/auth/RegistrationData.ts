export type RegistrationData = {
  fullName: string;
  registrationNumber: string;
  degree: string;
  graduationYear: string;
  email: string;
  alternateEmail: string;
  primaryMobile: string;
  alternateMobile: string;
  password: string;
  confirmPassword: string;
};

export type RegistrationField = keyof RegistrationData;
export type RegistrationErrors = Partial<Record<RegistrationField, string>>;
export type UpdateRegistration = (field: RegistrationField, value: string) => void;
