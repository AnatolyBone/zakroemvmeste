export type ApplicationStatus = 'NEW' | 'REVIEW' | 'APPROVED' | 'REJECTED';
export type StoryStatus = 'ACTIVE' | 'FINISHED';

export interface Application {
  id: string;
  name: string;
  age?: number;
  city?: string;
  contactTg?: string;
  contactEmail?: string;
  contactPhone?: string;
  debtType: string;
  debtAmount: number;
  bank?: string;
  story: string;
  status: ApplicationStatus;
  createdAt: string;
  consentPD: boolean;
  consentPublish: boolean;
}

export interface StoryUpdate {
  id: string;
  storyId: string;
  content: string;
  createdAt: string;
}

export interface Story {
  id: string;
  slug: string;
  name: string;
  city?: string;
  photoUrl?: string;
  totalAmount: number;
  collected: number;
  cardDetails: string;
  sbpDetails?: string;
  status: StoryStatus;
  createdAt: string;
  description?: string;
  updates: StoryUpdate[];
  applicationId?: string;
}

export interface Sponsor {
  id: string;
  name: string;
  logoUrl?: string;
  link: string;
  active: boolean;
}

export interface AdminUser {
  isAuthenticated: boolean;
}
