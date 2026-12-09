import type {
  ChapterMemberRecord,
  ChapterRecord,
  DistinguishedAlumnusRecord,
  EventItem,
  GalleryAlbumRecord,
  GalleryImageRecord,
  AlumniProfileRecord,
  HeroSlideRecord,
  LeadershipRecord,
  NewsRecord,
  NewsletterRecord,
  SpotlightRecord,
  VideoRecord,
} from "./types/content";
import type {
  AchievementRecord,
  AlumniInviteRecord,
  AlumniRequestRecord,
  EventFeedbackRecord,
  EventRegistrationRecord,
  OpportunityRecord,
  RequestType,
} from "./types/portal";

export type {
  ChapterMemberRecord,
  ChapterRecord,
  DistinguishedAlumnusRecord,
  AchievementRecord,
  AlumniInviteRecord,
  AlumniRequestRecord,
  EventRegistrationRecord,
  EventFeedbackRecord,
  EventItem,
  GalleryAlbumRecord,
  GalleryImageRecord,
  AlumniProfileRecord,
  HeroSlideRecord,
  LeadershipRecord,
  NewsRecord,
  NewsletterRecord,
  OpportunityRecord,
  RequestType,
  SpotlightRecord,
  VideoRecord,
};

export type ApprovalStatus = "pending" | "approved" | "rejected";

export interface SiteSettings {
  hero_title: string | null;
  hero_text: string | null;
  about_text: string | null;
  vision: string | null;
  mission: string | null;
  chancellor_name: string | null;
  chancellor_title: string | null;
  chancellor_quote: string | null;
  chancellor_message: string | null;
  chancellor_photo: string | null;
  address: string | null;
  office_room: string | null;
  contact_email: string | null;
  logo?: string | null;
  social_linkedin?: string | null;
  social_instagram?: string | null;
  social_facebook?: string | null;
  social_youtube?: string | null;
  social_x?: string | null;
}

export interface DirectusSchema {
  news: NewsRecord[];
  events: EventItem[];
  event_registrations: EventRegistrationRecord[];
  event_feedback: EventFeedbackRecord[];
  achievements: AchievementRecord[];
  alumni_requests: AlumniRequestRecord[];
  opportunities: OpportunityRecord[];
  alumni_invites: AlumniInviteRecord[];
  leadership_members: LeadershipRecord[];
  chapters: ChapterRecord[];
  chapter_members: ChapterMemberRecord[];
  newsletters: NewsletterRecord[];
  gallery_albums: GalleryAlbumRecord[];
  gallery_images: GalleryImageRecord[];
  videos: VideoRecord[];
  alumni_spotlights: SpotlightRecord[];
  distinguished_alumni: DistinguishedAlumnusRecord[];
  hero_slides: HeroSlideRecord[];
  site_settings: SiteSettings;
  alumni_profiles: AlumniProfileRecord[];
  directus_files: { id: string };
}
