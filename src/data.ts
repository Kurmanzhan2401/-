import { Barber, Service, Review } from "./types";

export const BARBERS: Barber[] = [
  {
    id: "marcus",
    name: "Marcus Thorne",
    role: "Master Barber & Founder",
    rating: 4.9,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop", // Female/Male options. Let's use clean professional modern heads.
    bio: "With over 15 years in master scissor work and classic grooming, Marcus founded The Sovereign to restore the art of luxury barbering to Gaithersburg. His signature is precision razor neck clean-ups and custom taper profiles.",
    specialties: ["Classic Scissor Work", "Sovereign Signature Cuts", "Razor Neck Finishes"]
  },
  {
    id: "sophia",
    name: "Sophia Sterling",
    role: "Senior Stylist & Designer",
    rating: 4.8,
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=256&auto=format&fit=crop",
    bio: "Sophia specializes in ultra-modern skin fades, textured French crops, and contemporary styles. Drawing from her hair design training in London, she crafts cuts that complement face architecture perfectly.",
    specialties: ["Skin Fades", "Textured Crops", "Modern Design Styling"]
  },
  {
    id: "jordan",
    name: "Jordan Vance",
    role: "Master Shave & Beard Artisan",
    rating: 4.9,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop",
    bio: "The sovereign of straight razor shaves. Jordan brings old-school Turkish grooming methods together with luxury cold-stone therapies. If you have a beard, Jordan is your architect.",
    specialties: ["Hot Towel Royal Shaves", "Beard Sculpting", "Scalp Massages & Spa"]
  }
];

export const SERVICES: Service[] = [
  {
    id: "sov-cut",
    name: "The Sovereign Cut",
    duration: 45,
    price: 55,
    category: "haircuts",
    description: "Our signature luxury haircut. Includes client consultation, double relaxing tea tree shampoo wash, hot towel neck clean, blow-dry finish, and premium pomade style."
  },
  {
    id: "exec-taper",
    name: "The Executive Taper",
    duration: 35,
    price: 45,
    category: "haircuts",
    description: "Precise taper, razor line-up, and hair washing. Tailored for sharp professional upkeep."
  },
  {
    id: "classic-trim",
    name: "Classic Trim & Wash",
    duration: 30,
    price: 40,
    category: "haircuts",
    description: "Standard clean haircut with shampoo wash, styled with quality matte styling products."
  },
  {
    id: "royal-shave",
    name: "The Royal Hot Towel Shave",
    duration: 50,
    price: 60,
    category: "beard",
    description: "The ultimate skin treat. Two rounds of hot steaming herbal towels, pre-shave hydration oil, smooth shaving cream with a badger-hair brush, double straight-razor shave, finished with cold-stone facial cooling and post-shave balm."
  },
  {
    id: "beard-sculpt",
    name: "Beard Sculpting & Razor Outline",
    duration: 30,
    price: 35,
    category: "beard",
    description: "Detailed length trimming, outline shaping with clippers, followed by hot towel straight razor cheek and neck clean-up with premium conditioning beard oil."
  },
  {
    id: "charcoal-facial",
    name: "The Purifying Charcoal Facial",
    duration: 25,
    price: 30,
    category: "spa",
    description: "Facial cleansing steam treatment, black charcoal clay mud peel to extract impurities, finished with organic volcanic skin hydration and massage."
  },
  {
    id: "scalp-therapy",
    name: "Sovereign Scalp Therapy",
    duration: 20,
    price: 25,
    category: "spa",
    description: "Invigorating tea tree scalp massage, steam towel wrapping, hair follicle activation session with scalp brush, and premium conditioning rinse."
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    clientName: "David K.",
    rating: 5,
    text: "The absolute best barbershop experience in MD. Marcus is an absolute artist. The shop has an amazing atmosphere, super clean, smells like rich cedar wood and premium cologne.",
    service: "The Sovereign Cut",
    date: "2026-06-28",
    createdAt: new Date("2026-06-28").toISOString()
  },
  {
    clientName: "Alex M.",
    rating: 5,
    text: "Jordan's Royal Shave is out of this world. I almost fell asleep during the cold stone massage. Highly recommend if you want to treat yourself. Parking is easy in the Downtown Gaithersburg garages.",
    service: "The Royal Hot Towel Shave",
    date: "2026-06-25",
    createdAt: new Date("2026-06-25").toISOString()
  },
  {
    clientName: "Preston H.",
    rating: 5,
    text: "Sophia gave me the cleanest mid-skin fade I've ever had. She paid serious attention to detail. Definitely booking with her again.",
    service: "The Executive Taper",
    date: "2026-06-20",
    createdAt: new Date("2026-06-20").toISOString()
  }
];

export const TIME_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM"
];

export const FACE_SHAPES = ["Round", "Oval", "Square", "Heart", "Chiseled/Diamond"];
export const HAIR_TEXTURES = ["Straight", "Wavy", "Curly", "Coily/Kinky"];
export const STYLE_PREFERENCES = [
  "Classic Professional (Executive, Suited)",
  "Modern Sharp (Skin Fade, High Taper, Edgy)",
  "Low-Maintenance (Casual, Buzz, Clean-cut)",
  "Bold & Artistic (Textured, Fringe, Long/Flowing)"
];
export const HAIR_LENGTHS = ["Short/Buzz", "Medium Length", "Long Hair"];
