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
    | "calendar-heart"
    | "flower2"
    | "clapperboard"
    | "globe"
    | "hammer"
    | "music"
    | "concierge-bell";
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

export interface FounderMember {
  id: string;
  name: string;
  role: string;
  initials: string;
  image: string;
  imagePosition?: string;
  qualification: string;
  phone?: string;
  phoneHref?: string;
  email?: string;
}

export interface CoreValueItem {
  number: string;
  title: string;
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

export const BRAND_PROFILE = {
  name: "TISSORA CONCEPTS",
  category: "Luxury Wedding & Event Management",
  experience: "5+ Years",
  copyrightYear: "2026",
  location: "Ahmedabad, Gujarat, India",
  address:
    "1006, I Square Corporate Park, Science City Road, Behind Marengo CIMS Hospital, Ahmedabad",
  phone: "+91 70960 92374",
  phoneHref: "+917096092374",
  whatsappNumber: "917096092374",
  email: "tissoraconcepts@gmail.com",
  workingHours: "9:00 AM – 8:00 PM",
  tagline: "Creating Experiences. Crafting Memories.",
  altTagline: "Where Imagination Meets Celebration.",
  philosophy:
    "Every celebration has a story. We create the experience that brings it to life.",
  storyQuote:
    "With over five years of experience, every event is another opportunity to create something extraordinary.",
  mission:
    "To create exceptional celebrations through innovative concepts, personalised planning, sophisticated design and flawless execution while delivering an extraordinary experience to every client.",
  vision:
    "To establish TISSORA CONCEPTS as a recognised name in the luxury wedding and event industry, known for its distinctive creativity, uncompromising quality and memorable experiences.",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#hero" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Portfolio", href: "#gallery" },
  { label: "Our Team", href: "#team" },
  { label: "Contact Us", href: "#contact" },
];

export const HERO_SCENES: HeroScene[] = [
  {
    id: "wedding",
    index: "01",
    label: "Wedding Planning",
    eyebrow: "Luxury Wedding & Event Management",
    headlineTop: "Creating",
    headlineGold: "Experiences.",
    description:
      "Every celebration has a story. Thoughtful planning, bespoke décor, and seamless execution from Ahmedabad to destination venues.",
    startFrame: 1,
    endFrame: 53,
  },
  {
    id: "decor",
    index: "02",
    label: "Hospitality",
    eyebrow: "Hospitality & Guest Management",
    headlineTop: "Crafting",
    headlineGold: "Memories.",
    description:
      "Guest welcoming, accommodation coordination, logistics, and gracious hospitality curated for every family and celebration.",
    startFrame: 54,
    endFrame: 107,
  },
  {
    id: "fabrication",
    index: "03",
    label: "Décor & Design",
    eyebrow: "Wedding Décor & Custom Structures",
    headlineTop: "Where Imagination",
    headlineGold: "Meets Celebration.",
    description:
      "Bespoke entrance gates, floral arches, thematic styling, and custom-fabricated installations shaped around your venue.",
    startFrame: 108,
    endFrame: 161,
  },
  {
    id: "production",
    index: "04",
    label: "Event Production",
    eyebrow: "Corporate & Large-Scale Events",
    headlineTop: "Seamless",
    headlineGold: "Production.",
    description:
      "Stage execution, sound, lighting, LED installations, and on-site management crafted for corporate celebrations and grand gatherings.",
    startFrame: 162,
    endFrame: 213,
  },
];

// Dedicated mobile frame-synced scenes for public/hero-frames-mobile (216 frames from Ai Reel.mp4 starting at old frame 6)
export const MOBILE_HERO_SCENES: HeroScene[] = [
  {
    id: "mobile-decor",
    index: "01",
    label: "Home Décor",
    eyebrow: "Home Décor & Floral Installations",
    headlineTop: "Where Imagination",
    headlineGold: "Meets Celebration.",
    description:
      "Bespoke entrance arches, floral styling, warm lighting, and custom-crafted décor designed around every home and venue.",
    startFrame: 24,
    endFrame: 46,
  },
  {
    id: "mobile-wedding",
    index: "02",
    label: "Wedding Planning",
    eyebrow: "Luxury Wedding & Event Management",
    headlineTop: "Creating",
    headlineGold: "Experiences.",
    description:
      "Every celebration has a story. Thoughtful planning, bespoke décor, and seamless execution from Ahmedabad to destination venues.",
    startFrame: 47,
    endFrame: 85,
  },
  {
    id: "mobile-hospitality",
    index: "03",
    label: "Hospitality",
    eyebrow: "Hospitality & Guest Management",
    headlineTop: "Crafting",
    headlineGold: "Memories.",
    description:
      "Guest welcoming, curated dining presentations, accommodation coordination, and gracious hospitality for every celebration.",
    startFrame: 119,
    endFrame: 135,
  },
  {
    id: "mobile-corporate",
    index: "04",
    label: "Corporate Events",
    eyebrow: "Corporate & Large-Scale Events",
    headlineTop: "Seamless",
    headlineGold: "Production.",
    description:
      "Stage execution, sound, lighting, LED installations, and on-site management crafted for corporate celebrations and grand gatherings.",
    startFrame: 136,
    endFrame: 216,
  },
];

export const ABOUT_STATS: AboutStat[] = [
  { value: "5+", label: "Years Experience" },
  { value: "03", label: "Co-Founders" },
  { value: "07", label: "Core Services" },
];

export const ABOUT_IMAGE_PAIRS: AboutImagePair[] = [
  {
    id: "luxury-weddings",
    theme: "Luxury Weddings",
    primarySrc: "/images/about-arch-main.jpg",
    primaryAlt:
      "TISSORA CONCEPTS luxury wedding mandap décor with white drapery and florals",
    secondarySrc: "/images/service-decorations.jpg",
    secondaryAlt:
      "Bespoke floral arch and thematic wedding décor design",
  },
  {
    id: "hospitality-hosting",
    theme: "Hospitality",
    primarySrc: "/images/service-catering.jpg",
    primaryAlt:
      "Curated hospitality and dining experience for luxury events",
    secondarySrc: "/images/about-arch-detail.jpg",
    secondaryAlt:
      "Minimalist candlelit table styling with warm metallic gold accents",
  },
  {
    id: "structures-events",
    theme: "Social & Private",
    primarySrc: "/images/service-house.jpg",
    primaryAlt:
      "Custom decorated entrance arch with florals and traditional lamps",
    secondarySrc: "/images/service-birthday.jpg",
    secondaryAlt:
      "Private celebration table styling with white and gold accents",
  },
];

export const ABOUT_VALUE_PROPS: ValueProp[] = [
  {
    title: "Creativity & Innovation",
    description:
      "Personalised concepts, moodboards, and fresh perspectives that turn every idea into an immersive environment.",
    iconName: "compass",
  },
  {
    title: "Seamless Execution",
    description:
      "Complete coordination across planning, décor, technical production, fabrication, artists, and guest logistics.",
    iconName: "layers",
  },
  {
    title: "Quality & Transparency",
    description:
      "A client-centric approach grounded in attention to detail, integrity, and uncompromising standards.",
    iconName: "award",
  },
];

export const FOUNDERS: FounderMember[] = [
  {
    id: "dhruv-modi",
    name: "Dhruv Arvindkumar Modi",
    role: "Co-Founder & Managing Director",
    initials: "DM",
    image: "/images/dhruv.png",
    imagePosition: "50% 30%",
    qualification: "MBA in Business Analytics",
    phone: "+91 70960 92374",
    phoneHref: "+917096092374",
    email: "tissoraconcepts@gmail.com",
  },
  {
    id: "madhav-chandak",
    name: "Madhav Shivratan Chandak",
    role: "Co-Founder",
    initials: "MC",
    image: "/images/madhav.png",
    imagePosition: "50% 30%",
    qualification: "BCom Honours",
    phone: "+91 92652 53130",
    phoneHref: "+919265253130",
  },
  {
    id: "dipak-chaturvedi",
    name: "Dipak Jayesh Chaturvedi",
    role: "Co-Founder",
    initials: "DC",
    image: "/images/deepak.png",
    imagePosition: "50% 30%",
    qualification: "MBA in Event Management",
    phone: "+91 73834 07598",
    phoneHref: "+917383407598",
  },
];

export const CORE_VALUES: CoreValueItem[] = [
  { number: "01", title: "Creativity and Innovation" },
  { number: "02", title: "Attention to Detail" },
  { number: "03", title: "Quality and Excellence" },
  { number: "04", title: "Client-Centric Approach" },
  { number: "05", title: "Integrity and Transparency" },
  { number: "06", title: "Seamless Execution" },
];

export const CORE_SERVICES: CoreServiceItem[] = [
  {
    id: "wedding-planning",
    number: "01",
    label: "Wedding Planning",
    tagline: "Planning, Scheduling & Coordination",
    description:
      "Complete wedding planning, event scheduling, coordination, vendor management and customised celebration experiences.",
    image: "/images/about-arch-main.jpg",
    iconName: "calendar-heart",
  },
  {
    id: "wedding-decor",
    number: "02",
    label: "Wedding Décor & Design",
    tagline: "Thematic Styling & Venue Transformation",
    description:
      "Bespoke décor concepts, thematic styling, moodboards, venue transformation, floral arrangements and immersive environments.",
    image: "/images/service-decorations.jpg",
    iconName: "flower2",
  },
  {
    id: "event-production",
    number: "03",
    label: "Event Production",
    tagline: "Stage, Sound, Lighting & LED",
    description:
      "Technical production, stage execution, sound, lighting, LED installations, fabrication coordination and on-site management.",
    image: "/images/service-production.jpg",
    iconName: "clapperboard",
  },
  {
    id: "destination-weddings",
    number: "04",
    label: "Destination Wedding Planning",
    tagline: "Venues, Logistics & Complete Execution",
    description:
      "Destination selection, venue coordination, guest logistics, hospitality, event planning and complete wedding execution.",
    image: "/images/gallery-mandap-wide.webp",
    iconName: "globe",
  },
  {
    id: "fabrication",
    number: "05",
    label: "Fabrication & Custom Structures",
    tagline: "Gates, Arches & CNC Installations",
    description:
      "Bespoke entrance gates, arches, stage structures, CNC elements, customised installations and creative event structures.",
    image: "/images/service-house.jpg",
    iconName: "hammer",
  },
  {
    id: "entertainment",
    number: "06",
    label: "Artist & Entertainment Management",
    tagline: "Performances, DJs & Live Acts",
    description:
      "Artist bookings, celebrity performances, DJs, live entertainment and curated event experiences.",
    image: "/images/service-corporate.jpg",
    iconName: "music",
  },
  {
    id: "hospitality",
    number: "07",
    label: "Hospitality & Guest Management",
    tagline: "Welcoming, Stays & Transportation",
    description:
      "Guest welcoming, accommodation coordination, transportation, guest assistance and hospitality management.",
    image: "/images/service-catering.jpg",
    iconName: "concierge-bell",
  },
];

export const SIGNATURE_EXPERIENCES: SignatureExperience[] = [
  {
    id: "luxury-weddings",
    title: "Luxury Weddings",
    caption: "Bespoke Concepts & Complete Wedding Execution",
    image: "/images/about-arch-main.jpg",
  },
  {
    id: "destination-weddings",
    title: "Destination Weddings",
    caption: "Venue Selection & Seamless Guest Logistics",
    image: "/images/service-decorations.jpg",
  },
  {
    id: "social-events",
    title: "Social Events",
    caption: "Private Parties & Curated Celebrations",
    image: "/images/service-birthday.jpg",
  },
  {
    id: "corporate-events",
    title: "Corporate Events",
    caption: "Grand Celebrations & Stage Production",
    image: "/images/service-corporate.jpg",
  },
  {
    id: "custom-structures",
    title: "Custom Structures",
    caption: "Entrance Gates, Arches & CNC Elements",
    image: "/images/service-house.jpg",
  },
  {
    id: "guest-hospitality",
    title: "Guest Hospitality",
    caption: "Warm Welcomes & Dedicated Assistance",
    image: "/images/service-catering.jpg",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    index: "01",
    title: "Twilight Mandap Sanctuary",
    location: "Wedding Décor & Design",
    category: "Weddings",
    image: "/images/gallery-mandap-wide.webp",
  },
  {
    id: "gal-2",
    index: "02",
    title: "Ivory Orchid Installation",
    location: "Floral Concepts",
    category: "Weddings",
    image: "/images/service-decorations.jpg",
  },
  {
    id: "gal-3",
    index: "03",
    title: "Evening Reception Pavilion",
    location: "Hospitality & Guest Management",
    category: "Hospitality",
    image: "/images/gallery-catering-wide.webp",
  },
  {
    id: "gal-4",
    index: "04",
    title: "Stage & Lighting Architecture",
    location: "Event Production",
    category: "Corporate",
    image: "/images/service-production.jpg",
  },
  {
    id: "gal-5",
    index: "05",
    title: "Custom Entrance & Lighting",
    location: "Fabrication & Structures",
    category: "Hospitality",
    image: "/images/gallery-house-wide.webp",
  },
  {
    id: "gal-6",
    index: "06",
    title: "Large-Scale Corporate Stage",
    location: "Corporate Events",
    category: "Corporate",
    image: "/images/gallery-corporate-wide.webp",
  },
  {
    id: "gal-7",
    index: "07",
    title: "Curated Table Styling",
    location: "Social & Private Events",
    category: "Hospitality",
    image: "/images/about-arch-detail.jpg",
  },
  {
    id: "gal-8",
    index: "08",
    title: "Private Celebration Table",
    location: "Milestone Gatherings",
    category: "Weddings",
    image: "/images/service-birthday.jpg",
  },
];
