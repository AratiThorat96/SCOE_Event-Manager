export type EventCategory = 'Technical' | 'Workshop' | 'Sports' | 'Cultural' | 'Leadership';

export interface EventItem {
  id: string;
  title: string;
  category: EventCategory;
  organizer: string;
  club: string;
  date: string;
  time: string;
  location: string;
  attendees: number;
  capacity: number;
  price: string;
  image: string;
  videoUrl: string;
  summary: string;
  description: string;
  highlights: string[];
  agenda: { time: string; item: string }[];
  speakers: { name: string; role: string }[];
}

export interface ClubActivity {
  id: string;
  name: string;
  tagline: string;
  lead: string;
  focus: string;
  color: string;
  image: string;
  achievements: string[];
  upcoming: string[];
}

export interface GalleryItem {
  id: string;
  type: 'image' | 'video';
  title: string;
  url: string;
  thumbnail: string;
}

export interface RegistrationRecord {
  id: string;
  eventId: string;
  fullName: string;
  email: string;
  phone: string;
  prn: string;
  department: string;
  year: string;
  section: string;
  accommodation: string;
  interests: string;
  experience: string;
  emergencyContact: string;
  portfolioUrl: string;
  paymentMode: string;
  transactionId: string;
  notes: string;
  consent: boolean;
}

export interface NewEventForm {
  title: string;
  category: EventCategory;
  organizer: string;
  club: string;
  date: string;
  time: string;
  location: string;
  capacity: number;
  price: string;
  image: string;
  videoUrl: string;
  summary: string;
  description: string;
  highlights: string;
}
