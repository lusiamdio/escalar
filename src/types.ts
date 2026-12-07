export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  deliverables: string[];
  targetAudience: string;
}

export interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  academicTitle: string;
  bio: string;
  quote: string;
  photoUrl: string;
  credentials: string[];
  publications?: string[];
  awards?: string[];
  purpose?: string;
  pillars?: {
    vision: string;
    mission: string;
    values: string;
    impact: string;
  };
}

export interface ClientSegment {
  id: string;
  title: string;
  description: string;
  iconName: string;
  examples: string;
  recommendedService: string;
}

export interface ValueItem {
  title: string;
  description: string;
  iconName: string;
}

export interface UniquePoint {
  title: string;
  description: string;
  iconName: string;
}

export interface HRDiagnosticQuestion {
  id: number;
  question: string;
  options: {
    label: string;
    score: number;
    recommendation: string;
    serviceId: string;
  }[];
}

export interface ContactFormData {
  name: string;
  company: string;
  sector: string;
  phone: string;
  email: string;
  serviceId: string;
  message: string;
}
