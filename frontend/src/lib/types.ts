export interface SiteContent {
  brand: {
    name: string;
    shortName: string;
    tagline: string;
    motto: string;
    logoUrl: string;
    signatureName: string;
    establishedYear: string;
  };
  hero: {
    titleLine1: string;
    titleLine2: string;
    description: string;
    ctaText: string;
    ctaHref: string;
    pillars: string[];
    slides: { imageUrl: string; caption: string }[];
  };
  about: {
    subtitle: string;
    heading: string;
    shortBrief: string;
    detailedDescription: string;
    imageUrl: string;
    stats: { value: number; suffix: string; label: string }[];
  };
  softairHighlight: {
    subtitle: string;
    heading: string;
    description: string;
    features: string[];
    imageUrl: string;
    ctaText: string;
  };
  pmcHighlight: {
    subtitle: string;
    heading: string;
    description: string;
    features: string[];
    imageUrl: string;
    ctaText: string;
  };
  executionSequence: {
    stepNumber: string;
    title: string;
    description: string;
    iconName: string;
  }[];
  videoSection: {
    subtitle: string;
    heading: string;
    description: string;
    thumbnailUrl: string;
    videoUrl: string;
    durationLabel: string;
  };
  interiorPage: {
    heroTitle: string;
    heroSubtitle: string;
    heroImageUrl: string;
    softairTitle: string;
    softairSubtitle: string;
    softairDescription: string;
    softairImageUrl: string;
    aboutHeading: string;
    aboutDescription: string;
    aboutHighlights: string[];
    aboutImageUrl: string;
  };
  pmcPage: {
    heroTitle: string;
    heroSubtitle: string;
    heroImageUrl: string;
    overviewTitle: string;
    overviewSubtitle: string;
    overviewDescription: string;
    overviewImageUrl: string;
    pillars: { title: string; description: string }[];
  };
  contact: {
    heading: string;
    subheading: string;
    phonePrimary: string;
    phoneSecondary: string;
    emailPrimary: string;
    emailSecondary: string;
    officeAddress: string;
    workingHours: string;
    socialLinks: {
      facebook: string;
      instagram: string;
      youtube: string;
      linkedin: string;
      whatsapp: string;
    };
  };
  footer: {
    aboutShort: string;
    copyrightText: string;
  };
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    keywords: string[];
    ogImageUrl: string;
  };
}

export interface ServiceItem {
  _id: string;
  title: string;
  slug: string;
  division: "Interior" | "PMC" | "Softair";
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  highlights: string[];
  order: number;
  isFeatured: boolean;
}

export interface ProjectItem {
  _id: string;
  title: string;
  slug: string;
  division: "interior" | "pmc";
  tags: string[];
  location: string;
  area: string;
  year: string;
  client: string;
  status: string;
  description: string;
  coverImageUrl: string;
  galleryUrls: string[];
  isFeaturedOnHome: boolean;
  order: number;
}

export interface TeamMemberItem {
  _id: string;
  name: string;
  role: string;
  division: "interior" | "pmc" | "leadership";
  bio: string;
  experience: string;
  imageUrl: string;
  order: number;
}

export interface TestimonialItem {
  _id: string;
  quote: string;
  authorName: string;
  location: string;
  projectType: string;
  rating: number;
  order: number;
  isActive: boolean;
}

export interface GalleryShotItem {
  _id: string;
  title: string;
  section: "interior-3d" | "pmc-shots";
  category: string;
  caption: string;
  imageUrl: string;
  order: number;
}

export interface InquiryItem {
  _id: string;
  name: string;
  contact: string;
  email: string;
  inquiryType: "PMC" | "Interior" | "Consultation";
  message: string;
  sourcePage: string;
  projectType?: string;
  propertySize?: string;
  designStyle?: string;
  timeline?: string;
  additionalServices?: string[];
  budgetRange?: string;
  status: "new" | "in-review" | "contacted" | "closed";
  adminNotes: string;
  createdAt: string;
}

export interface SiteBundle {
  siteContent: SiteContent;
  services: ServiceItem[];
  projects: ProjectItem[];
  team: TeamMemberItem[];
  testimonials: TestimonialItem[];
  galleryShots: GalleryShotItem[];
}
