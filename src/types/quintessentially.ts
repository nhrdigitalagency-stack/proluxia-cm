export type RoutePage =
  | 'home'
  | 'membership'
  | 'corporate'
  | 'experiences'
  | 'services'
  | 'noted'
  | 'about'
  | 'portal';

export type AboutSectionId =
  | 'story'
  | 'foundation'
  | 'faqs'
  | 'locations'
  | 'careers'
  | 'legal';

export type DivisionId =
  | 'travel'
  | 'restaurants'
  | 'exclusive-access'
  | 'lifestyle'
  | 'estates'
  | 'education'
  | 'art'
  | 'weddings'
  | 'events';

export type EnquiryTeamId =
  | 'individual'
  | 'corporate'
  | 'experiences'
  | 'partnerships'
  | 'press'
  | 'travel'
  | 'estates'
  | 'education'
  | 'weddings'
  | 'private-events';

export interface DivisionItem {
  id: DivisionId;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  capabilities: string[];
  image?: string;
  imageAlt?: string;
  representativeRequest: string;
}

export interface ShowcaseSlide {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  articleSlug: string;
}

export interface ServiceCardItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  targetPage: RoutePage;
  divisionId?: DivisionId;
}

export interface MembershipTier {
  id: string;
  name: string;
  audience: string;
  summary: string;
  highlights: string[];
  consultationNote: string;
}

export interface CapabilityComparisonRow {
  feature: string;
  privateTier: string;
  eliteTier: string;
  corporateTier: string;
}

export type ArticleCategory = 'All' | 'Travel' | 'Culture' | 'Gastronomy' | 'Estates';

export interface NotedArticle {
  id: string;
  slug: string;
  category: Exclude<ArticleCategory, 'All'>;
  title: string;
  deck: string;
  author: string;
  city: string;
  publishedDate: string;
  readTime: string;
  image?: string;
  imageAlt?: string;
  figureCaption: string;
  pullQuote: string;
  paragraphs: string[];
  relatedDivision: DivisionId;
}

export type OfficeRegion = 'Europe & UK' | 'North America' | 'Middle East' | 'Asia-Pacific';

export interface GlobalOffice {
  id: string;
  city: string;
  country: string;
  region: OfficeRegion;
  address: string;
  timezone: string;
  specialty: string;
  deskEmail: string;
}

export type ConciergeRequestStatus = 'Confirmed' | 'In Progress' | 'Awaiting Member';

export interface ConciergeRequest {
  id: string;
  title: string;
  division: DivisionId;
  city: string;
  targetDate: string;
  partySize: number;
  status: ConciergeRequestStatus;
  managerName: string;
  managerNote: string;
  createdAt: string;
}

export interface MemberCalendarEvent {
  id: string;
  title: string;
  city: string;
  dateLabel: string;
  category: string;
  description: string;
  capacityNote: string;
  rsvped: boolean;
}

export interface EnquirySubmission {
  id: string;
  teamId: EnquiryTeamId;
  teamLabel: string;
  salutation?: string;
  firstName: string;
  lastName: string;
  country?: string;
  email: string;
  countryCode?: string;
  phone: string;
  howDidYouHear?: string;
  newsletterOptIn?: boolean;
  notes: string;
  submittedAt: string;
}
