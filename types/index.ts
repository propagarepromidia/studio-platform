export type { User, Service, Booking, Payment, Availability, BookingStatus, PaymentStatus, Role } from "@prisma/client";

export interface TimeSlot {
  time: string;
  available: boolean;
  endTime: string;
  blockedBy?: "booking" | "manual" | "calendar";
}

export interface BookingFormData {
  serviceId: string;
  date: Date;
  startTime: string;
  guests: number;
  notes?: string;
  addonIds: string[];
  couponCode?: string;
  durationHours?: number;
  generatedScript?: string;
}

export interface PriceSummary {
  basePrice: number;
  addonsPrice: number;
  discount: number;
  total: number;
}

export interface DashboardStats {
  totalRevenue: number;
  totalBookings: number;
  confirmedBookings: number;
  pendingBookings: number;
  cancelledBookings: number;
  totalClients: number;
  revenueThisMonth: number;
  bookingsThisMonth: number;
}

export interface ServiceWithAddons {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription?: string | null;
  duration: number;
  price: number;
  currency: string;
  maxGuests: number;
  isActive: boolean;
  isFeatured: boolean;
  category: string;
  thumbnail?: string | null;
  features: string[];
  includes: string[];
  order: number;
  createdAt: Date;
  updatedAt: Date;
  addons: {
    id: string;
    name: string;
    description?: string | null;
    price: number;
    isActive: boolean;
  }[];
}

export interface BookingWithRelations {
  id: string;
  date: Date;
  startTime: string;
  endTime: string;
  duration: number;
  guests: number;
  notes?: string | null;
  status: string;
  totalPrice: number;
  finalPrice: number;
  createdAt: Date;
  user: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
    avatar?: string | null;
  };
  service: {
    id: string;
    name: string;
    duration: number;
    thumbnail?: string | null;
  };
  payment?: {
    status: string;
    amount: number;
    paidAt?: Date | null;
  } | null;
}

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
  features: string[];
  isPopular?: boolean;
  badge?: string;
}
