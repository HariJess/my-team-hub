export type TileColor =
  | "cream"
  | "stone"
  | "butter"
  | "lilac"
  | "mint"
  | "sky"
  | "peach"
  | "rose";

export type SocialNetwork = "twitter" | "facebook" | "email" | "whatsapp" | "linkedin";

export interface SocialLink {
  network: SocialNetwork;
  url: string;
}

export interface ExternalLink {
  label: string;
  url: string;
}

export interface Location {
  latitude: number;
  longitude: number;
  label: string;
  visibility: "team" | "hidden";
}

export interface TeamMember {
  id: string;
  fullName: string;
  jobTitle: string;
  department: string;
  company?: string;
  email?: string;
  phone?: string;
  about: string;
  /** Short one-liner shown in the map popup card (e.g. "Usually I don't bite"). */
  tagline?: string;
  avatarStyle: "notionists" | "personas" | "big-smile";
  avatarSeed: string;
  tile: TileColor;
  socials: SocialLink[];
  links: ExternalLink[];
  location?: Location;
}
