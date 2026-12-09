export interface EventItem {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  banner: string | null;
  start_datetime: "datetime";
  end_datetime: "datetime" | null;
  venue: string | null;
  registration_open: boolean;
  feedback_open: boolean;
}

export interface NewsRecord {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  body: string | null;
  cover_image: string | null;
  publish_date: string | null;
  status: string;
}

export interface LeadershipRecord {
  id: string;
  name: string;
  role: string;
  photo: string | null;
  bio: string | null;
  email: string | null;
  phone: string | null;
  sort: number;
  status: string;
}

export interface ChapterRecord {
  id: string;
  name: string;
  slug: string;
  city: string | null;
  country: string | null;
  description: string | null;
  image: string | null;
  contact_email: string | null;
  status: string;
}

export interface ChapterMemberRecord {
  id: string;
  name: string;
  designation: string | null;
  company: string | null;
  chapter_role: string | null;
  chapter: string;
  sort: number;
}

export interface NewsletterRecord {
  id: string;
  title: string;
  issue_date: string | null;
  cover_image: string | null;
  pdf_file: string | null;
  status: string;
}

export interface GalleryAlbumRecord {
  id: string;
  title: string;
  event_date: string | null;
  description: string | null;
  cover_image: string | null;
  status: string;
}

export interface GalleryImageRecord {
  id: string;
  image: string | null;
  caption: string | null;
  album: string;
  sort: number;
}

export interface VideoRecord {
  id: string;
  title: string;
  thumbnail: string | null;
  video_url: string | null;
  category: string | null;
  publish_date: string | null;
  status: string;
}

export interface SpotlightRecord {
  id: string;
  alumni_name: string;
  title: string;
  summary: string | null;
  story: string | null;
  photo: string | null;
  company: string | null;
  featured: boolean;
  status: string;
}

export interface DistinguishedAlumnusRecord {
  id: string;
  name: string;
  category: string | null;
  batch: string | null;
  photo: string | null;
  description: string | null;
  status: string;
}

export interface HeroSlideRecord {
  id: string;
  image: string | null;
  sort: number;
  status: string;
}

export interface AlumniProfileRecord {
  id: string;
  user: string;
  full_name: string;
  registration_number: string;
  degree: string;
  graduation_year: number;
  primary_mobile: string;
  alternate_mobile: string | null;
  alternate_email: string | null;
  current_company: string | null;
  designation: string | null;
  city: string | null;
  country: string | null;
  linkedin_url: string | null;
  approval_status: "pending" | "approved" | "rejected";
}
