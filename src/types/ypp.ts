export type PageId =
  | 'home'
  | 'about'
  | 'structure'
  | 'results'
  | 'resources';

export interface NavItem {
  id: PageId;
  label: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category:
    | 'Programme Announcements'
    | 'Training Activities'
    | 'Professional Development Events'
    | 'Participant Achievements';
  dateLabel: string;
  verificationStatus: 'Confirmed Milestone' | 'Sample Content · Placeholder';
  summary: string;
  body: string[];
  image?: string;
  imageAlt?: string;
}

export type DocumentCategory =
  | 'Programme Information'
  | 'Training and Development Materials'
  | 'Programme Reports'
  | 'Newsletters and Publications'
  | 'Official Announcements';

export interface DocumentItem {
  id: string;
  refCode: string;
  title: string;
  category: DocumentCategory;
  publicationDate: string;
  statusNote: string;
  description: string;
  previewSummary: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  statusNote: string;
  image: string;
  alt: string;
}

export interface EventItem {
  id: string;
  title: string;
  dateLabel: string;
  location: string;
  category: 'Milestone' | 'Orientation' | 'Training' | 'Workshop' | 'Institutional Engagement';
  statusNote: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  confirmationNote: string;
}
