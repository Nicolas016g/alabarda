export type MediaType = "video" | "image";

export interface SlideMedia {
  type: MediaType;
  src?: string;
  poster?: string;
  alt: string;
  spec: string;
}

export interface CTA {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "instagram" | "linkedin" | "facebook" | "behance";
}
