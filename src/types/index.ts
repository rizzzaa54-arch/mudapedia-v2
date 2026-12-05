export type VerificationStatus = "verified" | "pending";

export interface CompanyProfile {
  name: string;
  headline: string;
  description: string;
  vision: string;
  mission: string;
  status: VerificationStatus;
}

export interface ServiceItem {
  id: string;
  index: string;
  tag: string;
  title: string;
  description: string | null;
  status: VerificationStatus;
}

export interface WhyChooseUsItem {
  id: string;
  index: string;
  code: string;
  title: string;
  description: string;
  sourceNote: string;
  status: VerificationStatus;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  scopeNote: string;
  imageUrl: string | null;
  liveUrl: string | null;
  isPlaceholderMeta: boolean;
  status: VerificationStatus;
}

export interface PackageItem {
  id: string;
  index: string;
  tierCode: string;
  name: string;
  tokenAllocation: string;
  priceFormatted: string;
  priceNumeric: number;
  priceNote: string;
  description: string;
  featured?: boolean;
  features: string[];
  status: VerificationStatus;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string | null;
  status: VerificationStatus;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  status: VerificationStatus;
}

export interface ContactInfo {
  whatsapp: string;
  email: string | null;
  address: string;
  operatingHours: string;
  socials: {
    platform: string;
    url: string;
  }[];
  status: VerificationStatus;
}