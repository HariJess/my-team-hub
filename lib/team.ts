import type { TeamMember } from "@/types";

/**
 * Mock team roster. Replace with a Supabase query once the backend is wired up.
 * `avatarSeed` is a stable string — persisting the seed (not a URL) means the
 * avatar is reproducible across clients without depending on a third-party service.
 */
export const TEAM: TeamMember[] = [
  {
    id: "annette-black",
    fullName: "Annette Black",
    jobTitle: "Managers at Di-Max",
    department: "Management",
    company: "Di-Max",
    email: "annette.black@teammap.local",
    phone: "+33 1 23 45 67 80",
    about:
      "People-first manager. I coordinate our regional squads and love a good whiteboard session on Monday mornings.",
    tagline: "Mondays taste like fresh coffee ☕",
    avatarStyle: "notionists",
    avatarSeed: "Annette Black",
    tile: "cream",
    socials: [
      { network: "linkedin", url: "https://linkedin.com/in/annette-black" },
      { network: "twitter", url: "https://twitter.com/annetteblack" },
      { network: "email", url: "mailto:annette.black@teammap.local" },
    ],
    links: [
      { label: "My team page", url: "https://teammap.local/team/annette" },
    ],
    location: { latitude: 48.8566, longitude: 2.3522, label: "HQ – Paris", visibility: "team" },
  },
  {
    id: "lily-sadge",
    fullName: "Lily Sadge",
    jobTitle: "UX Writer",
    department: "Design",
    company: "Di-Max",
    email: "lily.sadge@teammap.local",
    phone: "+33 1 23 45 67 81",
    about:
      "Hi! My name is Lily and I have been writing text for interfaces for over 9 years. I will be glad to help you and answer any questions.",
    tagline: "Usually I don't bite 😊",
    avatarStyle: "notionists",
    avatarSeed: "Lily Sadge",
    tile: "stone",
    socials: [
      { network: "linkedin", url: "https://linkedin.com/in/lily-sadge" },
      { network: "twitter", url: "https://twitter.com/lilysadge" },
      { network: "facebook", url: "https://facebook.com/lilysadge" },
      { network: "whatsapp", url: "https://wa.me/33123456781" },
      { network: "email", url: "mailto:lily.sadge@teammap.local" },
    ],
    links: [
      { label: "My website", url: "https://esterwriter.com" },
      { label: "My author's course", url: "https://drive.google.com/course" },
    ],
    location: { latitude: 48.8738, longitude: 2.295, label: "Studio – Paris 17e", visibility: "team" },
  },
  {
    id: "ben-giget",
    fullName: "Ben Giget",
    jobTitle: "Managers at Solo",
    department: "Operations",
    company: "Solo",
    email: "ben.giget@teammap.local",
    phone: "+33 4 72 00 00 10",
    about:
      "Operations lead for our southern hubs. Ex-engineer, still writes SQL on weekends — ask me about logistics metrics.",
    tagline: "Ping me before the warehouses open 🚚",
    avatarStyle: "notionists",
    avatarSeed: "Ben Giget",
    tile: "butter",
    socials: [
      { network: "linkedin", url: "https://linkedin.com/in/ben-giget" },
      { network: "whatsapp", url: "https://wa.me/33472000010" },
      { network: "email", url: "mailto:ben.giget@teammap.local" },
    ],
    links: [{ label: "Ops dashboard", url: "https://teammap.local/ops" }],
    location: { latitude: 45.764, longitude: 4.8357, label: "Hub – Lyon", visibility: "team" },
  },
  {
    id: "nick-jasey",
    fullName: "Nick Jasey",
    jobTitle: "Director of HR",
    department: "People",
    company: "Di-Max",
    email: "nick.jasey@teammap.local",
    phone: "+33 1 23 45 67 82",
    about:
      "Director of HR. I run onboarding and the internal mobility program. Happy to chat about career paths over a coffee.",
    tagline: "Door's open — questions welcome 🚪",
    avatarStyle: "notionists",
    avatarSeed: "Nick Jasey",
    tile: "lilac",
    socials: [
      { network: "linkedin", url: "https://linkedin.com/in/nick-jasey" },
      { network: "email", url: "mailto:nick.jasey@teammap.local" },
    ],
    links: [{ label: "People handbook", url: "https://teammap.local/handbook" }],
    location: { latitude: 48.8738, longitude: 2.295, label: "HQ – Paris", visibility: "team" },
  },
  {
    id: "megan-bin",
    fullName: "Megan Bin",
    jobTitle: "Director of UX Design",
    department: "Design",
    company: "Di-Max",
    email: "megan.bin@teammap.local",
    phone: "+33 1 23 45 67 83",
    about:
      "Director of UX Design. I steward the design system and run quarterly design reviews — pop in anytime.",
    tagline: "Figma, forever ✏️",
    avatarStyle: "notionists",
    avatarSeed: "Megan Bin",
    tile: "mint",
    socials: [
      { network: "linkedin", url: "https://linkedin.com/in/megan-bin" },
      { network: "twitter", url: "https://twitter.com/meganbin" },
      { network: "whatsapp", url: "https://wa.me/33123456783" },
      { network: "email", url: "mailto:megan.bin@teammap.local" },
    ],
    links: [{ label: "Design system", url: "https://teammap.local/design-system" }],
    location: { latitude: 43.6047, longitude: 1.4442, label: "Studio – Toulouse", visibility: "team" },
  },
  {
    id: "oliver-reed",
    fullName: "Oliver Reed",
    jobTitle: "Senior Backend Engineer",
    department: "Engineering",
    company: "Di-Max",
    email: "oliver.reed@teammap.local",
    phone: "+33 1 23 45 67 84",
    about:
      "Backend engineer. Platform, APIs, and the occasional post-mortem write-up. Always open to a design doc review.",
    tagline: "Logs are my love language 📜",
    avatarStyle: "notionists",
    avatarSeed: "Oliver Reed",
    tile: "sky",
    socials: [
      { network: "linkedin", url: "https://linkedin.com/in/oliver-reed" },
      { network: "email", url: "mailto:oliver.reed@teammap.local" },
    ],
    links: [{ label: "RFCs", url: "https://teammap.local/rfcs" }],
    location: { latitude: 47.2184, longitude: -1.5536, label: "Remote – Nantes", visibility: "team" },
  },
  {
    id: "zoe-marin",
    fullName: "Zoe Marin",
    jobTitle: "Product Manager",
    department: "Product",
    company: "Di-Max",
    email: "zoe.marin@teammap.local",
    phone: "+33 1 23 45 67 85",
    about:
      "PM for the growth squad. I live between Figma comments and SQL queries. DM me for roadmap questions.",
    tagline: "Caffeine, charts, repeat ☕📊",
    avatarStyle: "notionists",
    avatarSeed: "Zoe Marin",
    tile: "peach",
    socials: [
      { network: "linkedin", url: "https://linkedin.com/in/zoe-marin" },
      { network: "twitter", url: "https://twitter.com/zoemarin" },
      { network: "facebook", url: "https://facebook.com/zoe.marin" },
      { network: "email", url: "mailto:zoe.marin@teammap.local" },
    ],
    links: [{ label: "Roadmap", url: "https://teammap.local/roadmap" }],
    location: { latitude: 43.7102, longitude: 7.262, label: "Office – Nice", visibility: "team" },
  },
];

export const ME_ID = "lily-sadge";

export function getMember(id: string): TeamMember | undefined {
  return TEAM.find((m) => m.id === id);
}
