export interface Barber {
  id: string;
  name: string;
  role: string;
  rating: number;
  avatar: string;
  bio: string;
  specialties: string[];
}

export interface Service {
  id: string;
  name: string;
  duration: number; // in minutes
  price: number;
  category: "haircuts" | "beard" | "spa";
  description: string;
}

export interface Booking {
  id?: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  barberId: string;
  barberName: string;
  serviceId: string;
  serviceName: string;
  price: number;
  date: string; // YYYY-MM-DD
  time: string; // e.g., "10:30 AM"
  notes?: string;
  status: "Confirmed" | "Completed" | "Cancelled";
  createdAt: string; // ISO string
}

export interface Review {
  id?: string;
  clientName: string;
  rating: number; // 1 to 5
  text: string;
  service: string;
  date: string;
  createdAt: string; // ISO string
}

export interface AIRecommendation {
  recommendedCut: string;
  cutDescription: string;
  beardRecommendation: string;
  stylingTips: string[];
  complementaryService: string;
}
