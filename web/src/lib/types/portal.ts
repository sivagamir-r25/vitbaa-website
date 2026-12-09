export interface EventRegistrationRecord {
  id: string;
  event: string;
  alumni_profile: string;
}

export interface EventFeedbackRecord {
  id: string;
  event: string;
  alumni_profile: string;
  rating: number;
  feedback: string;
}

export interface AchievementRecord {
  id: string;
  alumni_profile?: string;
  title: string;
  details: string | null;
  image: string | null;
  certificate: string | null;
  status: string;
  date_created: string;
}

export type RequestType =
  | "contact" | "campus_visit" | "recruit" | "volunteer"
  | "mentor" | "chapter_request" | "other";

export interface AlumniRequestRecord {
  id: string;
  alumni_profile?: string;
  request_type: RequestType;
  subject: string;
  message: string;
  attachment: string | null;
  status: string;
  date_created: string;
}

export interface OpportunityRecord {
  id: string;
  submitted_by?: string;
  type: string;
  title: string;
  organization: string | null;
  description: string;
  external_url: string | null;
  status: string;
  expiry_date: string | null;
}

export interface AlumniInviteRecord {
  id: string;
  invited_by?: string;
  email: string;
  status: string;
}
