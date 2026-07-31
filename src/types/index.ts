export type AdminRole = 'super_admin' | 'property_manager' | 'content_manager' | 'finance_manager';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  avatar: string;
  lastLogin: string;
  department: string;
}

export interface RoomType {
  id: string;
  name: string;
  capacityAdults: number;
  capacityChildren: number;
  pricePerNight: number;
  inventoryCount: number;
  description: string;
  images: string[];
}

export interface SpecialOffer {
  id: string;
  title: string;
  discountPercentage: number;
  validFrom: string;
  validTo: string;
  code: string;
  active: boolean;
}

export interface DatePriceOverride {
  date: string; // YYYY-MM-DD
  price: number;
  isAvailable: boolean;
  notes?: string;
}

export interface Resort {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  location: string;
  stateRegion: string;
  description: string;
  coverImage: string;
  images: string[];
  videoUrl?: string;
  pricing: {
    adultRate: number;
    childRate: number;
    weekendSurgePercentage: number; // e.g., 15 for 15%
    currency: string;
  };
  rating: number;
  reviewCount: number;
  amenities: string[];
  rooms: RoomType[];
  specialOffers: SpecialOffer[];
  dateOverrides: DatePriceOverride[];
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string;
    canonicalUrl: string;
  };
  isPublished: boolean;
  isFeatured: boolean;
  createdAt: string;
}

export interface Homestay {
  id: string;
  name: string;
  slug: string;
  location: string;
  hostName: string;
  hostContact: string;
  description: string;
  coverImage: string;
  images: string[];
  videoUrl?: string;
  pricing: {
    baseRatePerNight: number;
    extraGuestFee: number;
    cleaningFee: number;
    weekendSurgePercentage: number;
  };
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  rooms: RoomType[];
  specialOffers: SpecialOffer[];
  dateOverrides: DatePriceOverride[];
  isPublished: boolean;
  isFeatured: boolean;
  createdAt: string;
}

export interface ItineraryItem {
  day: number;
  title: string;
  description: string;
  activities: string[];
  mealsIncluded: string[]; // ['Breakfast', 'Lunch', 'Dinner']
}

export interface TravelPackage {
  id: string;
  title: string;
  slug: string;
  destination: string;
  durationDays: number;
  durationNights: number;
  description: string;
  coverImage: string;
  images: string[];
  pricing: {
    perPersonRate: number;
    coupleRate: number;
    groupDiscountPercentage: number;
  };
  itinerary: ItineraryItem[];
  inclusions: string[];
  exclusions: string[];
  pickupLocations: string[];
  isPublished: boolean;
  isFeatured: boolean;
  createdAt: string;
}

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';
export type PaymentStatus = 'paid' | 'partial' | 'pending' | 'refunded';
export type BookingItemType = 'resort' | 'homestay' | 'package';

export interface Booking {
  id: string;
  bookingNumber: string;
  itemType: BookingItemType;
  itemId: string;
  itemName: string;
  itemLocation: string;
  itemImage: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  checkInDate: string;
  checkOutDate: string;
  adultsCount: number;
  childrenCount: number;
  assignedRoomOrVilla?: string;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: string;
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  amountPaid: number;
  couponCodeApplied?: string;
  specialRequests?: string;
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  country: string;
  avatar: string;
  loyaltyTier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  loyaltyPoints: number;
  totalBookings: number;
  totalSpent: number;
  isBlocked: boolean;
  joinedDate: string;
  notes?: string;
}

export interface Review {
  id: string;
  propertyType: 'resort' | 'homestay';
  propertyId: string;
  propertyName: string;
  customerName: string;
  customerEmail: string;
  customerAvatar?: string;
  rating: number; // 1 to 5
  title: string;
  comment: string;
  status: 'pending' | 'approved' | 'rejected';
  adminReply?: {
    replyText: string;
    repliedBy: string;
    repliedAt: string;
  };
  createdAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minBookingValue: number;
  validFrom: string;
  validTo: string;
  usageLimit: number;
  usageCount: number;
  active: boolean;
}

export interface HeroSlide {
  id: string;
  headline: string;
  subtitle: string;
  imageUrl: string;
  ctaText: string;
  ctaLink: string;
  active: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface CMSContent {
  heroSlides: HeroSlide[];
  aboutUs: {
    heading: string;
    story: string;
    mission: string;
    establishedYear: number;
    happyGuestsCount: number;
    resortsCount: number;
    awardsWon: number;
  };
  contactDetails: {
    primaryPhone: string;
    supportEmail: string;
    whatsappNumber: string;
    officeAddress: string;
    supportHours: string;
    facebookUrl: string;
    instagramUrl: string;
    twitterUrl: string;
  };
  faqs: FAQItem[];
  privacyPolicy: string;
  termsConditions: string;
  footerContent: {
    aboutText: string;
    copyrightNotice: string;
    newsletterHeadline: string;
  };
}

export interface PaymentGatewayConfig {
  name: string;
  enabled: boolean;
  testMode: boolean;
  publicKey: string;
  secretKey: string;
  webhookSecret?: string;
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
}

export interface Settings {
  general: {
    siteTitle: string;
    tagline: string;
    logoUrl: string;
    currencyCode: string;
    currencySymbol: string;
    timezone: string;
  };
  paymentGateways: {
    razorpay: PaymentGatewayConfig;
    stripe: PaymentGatewayConfig;
    paypal: PaymentGatewayConfig;
  };
  emailTemplates: EmailTemplate[];
  smsWhatsApp: {
    provider: string;
    apiKey: string;
    senderId: string;
    autoSendBookingConfirmationSMS: boolean;
    autoSendWhatsAppAlerts: boolean;
  };
  tax: {
    gstPercentageLuxuryResorts: number;
    gstPercentageHomestays: number;
    taxRegistrationNumber: string;
    pricesIncludeTax: boolean;
  };
  notifications: {
    adminEmailAlerts: boolean;
    notifyOnNewBooking: boolean;
    notifyOnCancellation: boolean;
    notifyOnLowAvailability: boolean;
    alertEmail: string;
  };
}

export interface SystemNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'booking' | 'review' | 'system' | 'cancellation' | 'payment';
  read: boolean;
  linkTab?: string;
}
