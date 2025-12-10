export interface ServiceItem {
  title: string;
  description: string;
  items: string[];
}

export interface TestimonialItem {
  name: string;
  quote: string;
}

export interface GalleryItem {
  title: string;
  description: string;
  beforeImg: string;
  afterImg: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceDetailStep {
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServiceDetail {
  slug: string;
  title: string;
  subtitle: string;
  heroImage: string;
  category: string;
  description: string;
  whoNeedsIt: string[];
  procedureSteps: ServiceDetailStep[];
  benefits: string[];
  aftercare: string[];
  faqs: FAQItem[];
  beforeAfterImage?: {
    before: string;
    after: string;
    label: string;
  };
}