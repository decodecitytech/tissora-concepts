export interface NavItem {
  label: string;
  href: string;
}

export interface CoreServiceItem {
  id: string;
  number: string;
  label: string;
  tagline: string;
  description: string;
  image: string;
  iconName:
    | "clapperboard"
    | "flower2"
    | "utensils-crossed"
    | "briefcase"
    | "home"
    | "party-popper";
}

export interface HeroScene {
  id: string;
  index: string;
  label: string;
  eyebrow: string;
  headlineTop: string;
  headlineGold: string;
  description: string;
  startFrame: number;
  endFrame: number;
}

export interface AboutStat {
  value: string;
  label: string;
}

export interface AboutImagePair {
  id: string;
  theme: string;
  primarySrc: string;
  primaryAlt: string;
  secondarySrc: string;
  secondaryAlt: string;
}

export interface ValueProp {
  title: string;
  description: string;
  iconName: "compass" | "layers" | "award";
}

export interface SignatureExperience {
  id: string;
  title: string;
  caption: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  index: string;
  title: string;
  location: string;
  category: "Weddings" | "Corporate" | "Hospitality";
  image: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  eventTag: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Events", href: "#events" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const HERO_SCENES: HeroScene[] = [
  {
    id: "wedding",
    index: "01",
    label: "Event Decorations",
    eyebrow: "Event Decoration & Mandap Design",
    headlineTop: "Timeless",
    headlineGold: "Celebrations",
    description:
      "Artistic event decoration, sculpted floral mandaps, and warm twilight lighting designed for unforgettable wedding ceremonies.",
    startFrame: 1,
    endFrame: 53,
  },
  {
    id: "catering",
    index: "02",
    label: "Catering Services",
    eyebrow: "Curated Culinary Experiences",
    headlineTop: "Refined",
    headlineGold: "Hospitality",
    description:
      "Thoughtfully curated catering services, artful presentation, and attentive banquet hospitality for discerning guests.",
    startFrame: 54,
    endFrame: 107,
  },
  {
    id: "house",
    index: "03",
    label: "House Inaugurations",
    eyebrow: "House Inauguration Decoration",
    headlineTop: "Gracious",
    headlineGold: "Welcomes",
    description:
      "Warm marigold styling, serene brass lighting, and seamlessly coordinated house inauguration celebrations for your new home.",
    startFrame: 108,
    endFrame: 161,
  },
  {
    id: "corporate",
    index: "04",
    label: "Corporate Events",
    eyebrow: "Corporate Event Management",
    headlineTop: "Seamless",
    headlineGold: "Production",
    description:
      "Purpose-built event production, crisp staging, and dependable coordination for executive summits and brand launches.",
    startFrame: 162,
    endFrame: 213,
  },
];

export const ABOUT_STATS: AboutStat[] = [
  { value: "150+", label: "Curated Celebrations" },
  { value: "06", label: "Core Disciplines" },
  { value: "100%", label: "Tailored Execution" },
];

export const ABOUT_IMAGE_PAIRS: AboutImagePair[] = [
  {
    id: "bride-groom",
    theme: "Weddings & Decor",
    primarySrc: "/images/about-arch-main.jpg",
    primaryAlt:
      "Luxury wedding mandap event decoration with white silk drapery and floral arrangements",
    secondarySrc: "/images/service-decorations.jpg",
    secondaryAlt:
      "Minimalist orchid floral arch event decoration by Tissora Concepts",
  },
  {
    id: "event-hosting",
    theme: "Culinary & Hosting",
    primarySrc: "/images/service-catering.jpg",
    primaryAlt:
      "Curated fine-dining catering services with plated gourmet presentation",
    secondarySrc: "/images/about-arch-detail.jpg",
    secondaryAlt:
      "Candlelit luxury table decoration and brushed gold cutlery setting",
  },
  {
    id: "milestone-spaces",
    theme: "Private Milestones",
    primarySrc: "/images/service-house.jpg",
    primaryAlt:
      "Traditional marigold and jasmine house inauguration decoration at entrance",
    secondarySrc: "/images/service-birthday.jpg",
    secondaryAlt:
      "Bespoke lavish birthday party planning and minimalist cake table styling",
  },
];

export const ABOUT_VALUE_PROPS: ValueProp[] = [
  {
    title: "Intentional Design",
    description:
      "Every venue is thoughtfully planned around guest flow, lighting balance, and cohesive visual poise.",
    iconName: "compass",
  },
  {
    title: "Unified Coordination",
    description:
      "Event production, artistic decor, and catering services work in harmony under one dedicated lead.",
    iconName: "layers",
  },
  {
    title: "Quiet Reliability",
    description:
      "Personal attention to every detail ensures calm, punctual delivery from early concept to final farewell.",
    iconName: "award",
  },
];

export const CORE_SERVICES: CoreServiceItem[] = [
  {
    id: "production",
    number: "01",
    label: "Event Production",
    tagline: "Planning, Staging & Technical Direction",
    description:
      "Creative planning, end-to-end production management, and disciplined coordination for flawless execution.",
    image: "/images/service-production.jpg",
    iconName: "clapperboard",
  },
  {
    id: "decorations",
    number: "02",
    label: "Event Decorations",
    tagline: "Artistic Styling & Thematic Concepts",
    description:
      "Sophisticated event decoration, custom floral installations, and visually balanced environments tailored to your setting.",
    image: "/images/service-decorations.jpg",
    iconName: "flower2",
  },
  {
    id: "catering",
    number: "03",
    label: "Catering Services",
    tagline: "Curated Menus & Gracious Hospitality",
    description:
      "Thoughtfully curated culinary experiences, refined food presentation, and attentive hospitality for every guest.",
    image: "/images/service-catering.jpg",
    iconName: "utensils-crossed",
  },
  {
    id: "corporate",
    number: "04",
    label: "Corporate Events",
    tagline: "Conferences, Launches & Galas",
    description:
      "Professional corporate event management for business gatherings, executive summits, product launches, and celebrations.",
    image: "/images/service-corporate.jpg",
    iconName: "briefcase",
  },
  {
    id: "inaugurations",
    number: "05",
    label: "House Inaugurations",
    tagline: "Welcoming Spaces & Ceremonial Styling",
    description:
      "Beautifully coordinated house inauguration decoration and welcoming celebrations crafted for intimate family milestones.",
    image: "/images/service-house.jpg",
    iconName: "home",
  },
  {
    id: "birthdays",
    number: "06",
    label: "Lavish Birthday Parties",
    tagline: "Personalized Concepts & Celebration Design",
    description:
      "Personalized birthday party planning, custom thematic decor, and memorable celebrations for milestone years.",
    image: "/images/service-birthday.jpg",
    iconName: "party-popper",
  },
];

// Distinct from Core Services — curated atmospheres for "Find your way in"
export const SIGNATURE_EXPERIENCES: SignatureExperience[] = [
  {
    id: "royal-weddings",
    title: "Bespoke Weddings",
    caption: "Architectural Mandaps & Evening Vows",
    image: "/images/about-arch-main.jpg",
  },
  {
    id: "floral-ateliers",
    title: "Thematic Styling",
    caption: "Sculpted Florals & Custom Environments",
    image: "/images/service-decorations.jpg",
  },
  {
    id: "culinary-soirees",
    title: "Culinary Dining",
    caption: "Curated Menus & Gracious Table Service",
    image: "/images/service-catering.jpg",
  },
  {
    id: "executive-summits",
    title: "Executive Summits",
    caption: "Brand Launches & Business Gatherings",
    image: "/images/service-corporate.jpg",
  },
  {
    id: "griha-pravesh",
    title: "Home Welcomes",
    caption: "Sacred Thresholds & Warm Hospitality",
    image: "/images/service-house.jpg",
  },
  {
    id: "milestone-galas",
    title: "Private Milestones",
    caption: "Lavish Birthday Soirées & Table Art",
    image: "/images/service-birthday.jpg",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    index: "01",
    title: "Twilight Courtyard Mandap",
    location: "Wedding Decoration",
    category: "Weddings",
    image: "/images/gallery-mandap-wide.webp",
  },
  {
    id: "gal-2",
    index: "02",
    title: "Ivory Orchid Installation",
    location: "Floral Styling",
    category: "Weddings",
    image: "/images/service-decorations.jpg",
  },
  {
    id: "gal-3",
    index: "03",
    title: "Evening Reception Pavilion",
    location: "Catering Services",
    category: "Hospitality",
    image: "/images/gallery-catering-wide.webp",
  },
  {
    id: "gal-4",
    index: "04",
    title: "Architectural Stage Lighting",
    location: "Event Production",
    category: "Corporate",
    image: "/images/service-production.jpg",
  },
  {
    id: "gal-5",
    index: "05",
    title: "Griha Pravesh Residence Decor",
    location: "House Inauguration",
    category: "Hospitality",
    image: "/images/gallery-house-wide.webp",
  },
  {
    id: "gal-6",
    index: "06",
    title: "Annual Leadership Summit",
    location: "Corporate Event",
    category: "Corporate",
    image: "/images/gallery-corporate-wide.webp",
  },
  {
    id: "gal-7",
    index: "07",
    title: "Candlelit Tasting Setting",
    location: "Private Dining",
    category: "Hospitality",
    image: "/images/about-arch-detail.jpg",
  },
  {
    id: "gal-8",
    index: "08",
    title: "Milestone Birthday Table",
    location: "Birthday Planning",
    category: "Weddings",
    image: "/images/service-birthday.jpg",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    quote:
      "Tissora Concepts handled our wedding decoration and catering with remarkable calm. Every floral arch felt considered, and our guests still mention the warmth of the evening hospitality.",
    author: "Ananya & Rohan Kapoor",
    role: "Private Wedding",
    eventTag: "Event Decorations & Catering",
  },
  {
    id: "t-2",
    quote:
      "From stage lighting to keynote timing, their corporate event management team kept our annual summit composed and seamless from opening remarks to closing dinner.",
    author: "Vikramaditya Nair",
    role: "VP Brand Experience",
    eventTag: "Corporate Events & Production",
  },
  {
    id: "t-3",
    quote:
      "Our house inauguration felt warm, welcoming, and completely unhurried. They balanced traditional marigold decoration with understated elegance throughout our new home.",
    author: "Meera & Siddharth Rao",
    role: "Home Inauguration",
    eventTag: "House Inaugurations",
  },
];
