import {
  Resort,
  Homestay,
  TravelPackage,
  Booking,
  Customer,
  Review,
  Coupon,
  CMSContent,
  Settings,
  AdminUser,
  SystemNotification
} from '../types';

export const INITIAL_ADMIN_USERS: AdminUser[] = [
  {
    id: 'user-1',
    name: 'Alexander Wright',
    email: 'admin@luxurystays.com',
    role: 'super_admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    lastLogin: '2026-07-29 08:30 AM',
    department: 'Executive Operations'
  },
  {
    id: 'user-2',
    name: 'Elena Rostova',
    email: 'manager@luxurystays.com',
    role: 'property_manager',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    lastLogin: '2026-07-28 04:15 PM',
    department: 'Hospitality Operations'
  },
  {
    id: 'user-3',
    name: 'Marcus Vance',
    email: 'content@luxurystays.com',
    role: 'content_manager',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
    lastLogin: '2026-07-27 11:00 AM',
    department: 'Marketing & SEO'
  }
];

export const INITIAL_RESORTS: Resort[] = [
  {
    id: 'resort-1',
    name: 'The Grand Azure Ocean Spa & Resort',
    slug: 'grand-azure-ocean-spa-resort',
    tagline: 'Ultra-Luxury Oceanfront Sanctuary with Private Infinity Pools',
    location: 'North Malé Atoll, Maldives',
    stateRegion: 'Maldives Outer Island',
    description: 'Perched over crystal turquoise lagoons, The Grand Azure delivers unparallelled seclusion, fine dining, and bespoke wellness treatments surrounded by marine nature sanctuaries.',
    coverImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200'
    ],
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    pricing: {
      adultRate: 8500,
      childRate: 3500,
      weekendSurgePercentage: 20,
      currency: 'INR'
    },
    rating: 4.9,
    reviewCount: 142,
    amenities: ['Private Infinity Pool', 'Spa & Wellness Sanctuary', 'Helipad Access', 'Overwater Bar', 'Underwater Dining', 'Free High-Speed Wi-Fi', 'Butler Service', 'Private Beach Access'],
    rooms: [
      {
        id: 'room-101',
        name: 'Overwater Sunset Villa',
        capacityAdults: 2,
        capacityChildren: 1,
        pricePerNight: 850,
        inventoryCount: 12,
        description: 'Direct lagoon glass floor viewing panel, outdoor rain shower, and glass rim infinity pool.',
        images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800']
      },
      {
        id: 'room-102',
        name: 'Presidential Royal Lagoon Suite',
        capacityAdults: 4,
        capacityChildren: 2,
        pricePerNight: 1800,
        inventoryCount: 4,
        description: '240 sqm private compound with dedicated butler, private wine cellar, and private catamaran charter.',
        images: ['https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800']
      }
    ],
    specialOffers: [
      {
        id: 'so-1',
        title: 'Honeymoon Lagoon Romance',
        discountPercentage: 15,
        validFrom: '2026-08-01',
        validTo: '2026-11-30',
        code: 'HONEYMOON15',
        active: true
      }
    ],
    dateOverrides: [
      { date: '2026-12-25', price: 1250, isAvailable: true, notes: 'Christmas Peak Rate' },
      { date: '2026-12-31', price: 1500, isAvailable: true, notes: 'New Year Gala Night' }
    ],
    seo: {
      metaTitle: 'Grand Azure Ocean Spa & Resort | Official Maldivian Luxury',
      metaDescription: 'Book Overwater Villas with private infinity pools at Grand Azure Resort. Unmatched Maldivian hospitality.',
      keywords: 'maldives resort, overwater villa, luxury spa, grand azure',
      canonicalUrl: 'https://luxurystays.com/resorts/grand-azure-ocean-spa-resort'
    },
    isPublished: true,
    isFeatured: true,
    createdAt: '2025-10-15'
  },
  {
    id: 'resort-2',
    name: 'Serengeti Mist Mountain Retreat',
    slug: 'serengeti-mist-mountain-retreat',
    tagline: 'High-Altitude Luxury Lodge with Panoramic Wildlife Views',
    location: 'Ngorongoro Highlands, Tanzania',
    stateRegion: 'East Africa Highlands',
    description: 'Immerse yourself in East Africa’s wild heart with floor-to-ceiling glass suites overlooking crater views, guided 4x4 safaris, and gourmet fireside dining.',
    coverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=1200'
    ],
    pricing: {
      adultRate: 620,
      childRate: 280,
      weekendSurgePercentage: 15,
      currency: 'USD'
    },
    rating: 4.8,
    reviewCount: 98,
    amenities: ['4x4 Safari Drives', 'Fireside Lounge', 'All-Inclusive Gourmet Dining', 'Heated Mountain Pool', 'Stargazing Observatory', 'Cultural Tours'],
    rooms: [
      {
        id: 'room-201',
        name: 'Crater View Ridge Chalet',
        capacityAdults: 2,
        capacityChildren: 1,
        pricePerNight: 620,
        inventoryCount: 8,
        description: 'Freestanding cedar Chalet with wood-burning fireplace and private telescope.',
        images: ['https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800']
      }
    ],
    specialOffers: [],
    dateOverrides: [],
    seo: {
      metaTitle: 'Serengeti Mist Retreat | Ngorongoro Safari Lodge',
      metaDescription: 'Experience five-star luxury safaris in Tanzania with Serengeti Mist Retreat.',
      keywords: 'tanzania safari lodge, ngorongoro crater, luxury wildlife retreat',
      canonicalUrl: 'https://luxurystays.com/resorts/serengeti-mist-mountain-retreat'
    },
    isPublished: true,
    isFeatured: true,
    createdAt: '2025-11-02'
  },
  {
    id: 'resort-3',
    name: 'Misty Woods Plantation & Eco Spa',
    slug: 'misty-woods-plantation-eco-spa',
    tagline: 'Nestled amidst 200 acres of lush coffee plantations & cloud forests',
    location: 'Coorg, Karnataka, India',
    stateRegion: 'Western Ghats',
    description: 'Unwind in heritage colonial cottages equipped with private jacuzzi decks, private coffee tasting sessions, and therapeutic Ayurveda treatments.',
    coverImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200'
    ],
    pricing: {
      adultRate: 240,
      childRate: 90,
      weekendSurgePercentage: 25,
      currency: 'USD'
    },
    rating: 4.7,
    reviewCount: 84,
    amenities: ['Ayurvedic Spa Center', 'Coffee Plantation Walks', 'Private Jacuzzi', 'Infinity Pool', 'Organic Farm Dining', 'Jeep Trekking'],
    rooms: [
      {
        id: 'room-301',
        name: 'Heritage Estate Cottage',
        capacityAdults: 2,
        capacityChildren: 2,
        pricePerNight: 240,
        inventoryCount: 15,
        description: 'Spacious cottage built in traditional South Indian timber craft overlooking misty valley.',
        images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800']
      }
    ],
    specialOffers: [
      {
        id: 'so-2',
        title: 'Monsoon Plantation Escape',
        discountPercentage: 20,
        validFrom: '2026-07-01',
        validTo: '2026-09-30',
        code: 'MONSOON20',
        active: true
      }
    ],
    dateOverrides: [],
    seo: {
      metaTitle: 'Misty Woods Plantation Spa Coorg | Luxury Eco Resort',
      metaDescription: 'Relax in Coorg coffee estates at Misty Woods Eco Spa & Resort.',
      keywords: 'coorg resort, coffee plantation stay, ayurveda resort',
      canonicalUrl: 'https://luxurystays.com/resorts/misty-woods-plantation-eco-spa'
    },
    isPublished: true,
    isFeatured: false,
    createdAt: '2026-01-10'
  }
];

export const INITIAL_HOMESTAYS: Homestay[] = [
  {
    id: 'hs-1',
    name: 'Pine Tree Heritage Cottage & Orchards',
    slug: 'pine-tree-heritage-cottage',
    location: 'Manali, Himachal Pradesh, India',
    hostName: 'Captain Ramesh Sharma (Retd.)',
    hostContact: '+91 98160 44321',
    description: 'A charming 120-year-old wooden apple orchard estate offering authentic Himalayan home-cooked meals, bonfire nights under starry skies, and warm mountain hospitality.',
    coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200'
    ],
    pricing: {
      baseRatePerNight: 120,
      extraGuestFee: 25,
      cleaningFee: 15,
      weekendSurgePercentage: 10
    },
    maxGuests: 6,
    bedrooms: 3,
    bathrooms: 3,
    amenities: ['Apple Orchard Access', 'Fireplace in Lounge', 'Home Cooked Meals', 'High Speed Fiber Wi-Fi', 'Mountain View Balcony', 'Pet Friendly'],
    rooms: [
      {
        id: 'hs-room-1',
        name: 'Attic Pine Suite',
        capacityAdults: 2,
        capacityChildren: 1,
        pricePerNight: 120,
        inventoryCount: 1,
        description: 'Cozy sloping roof timber bedroom with glass skylight for stargazing.',
        images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800']
      }
    ],
    specialOffers: [],
    dateOverrides: [],
    isPublished: true,
    isFeatured: true,
    createdAt: '2026-02-01'
  },
  {
    id: 'hs-2',
    name: 'The French Quarter Courtyard Villa',
    slug: 'french-quarter-courtyard-villa',
    location: 'White Town, Puducherry, India',
    hostName: 'Sophie & Pierre Laurent',
    hostContact: '+91 94432 12890',
    description: 'Sunkissed yellow Franco-Tamil heritage villa with high ceilings, lush courtyard garden, private plunge pool, and gourmet croissant breakfast included.',
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200'
    ],
    pricing: {
      baseRatePerNight: 180,
      extraGuestFee: 30,
      cleaningFee: 20,
      weekendSurgePercentage: 15
    },
    maxGuests: 8,
    bedrooms: 4,
    bathrooms: 4,
    amenities: ['Private Courtyard Pool', 'French Bakery Breakfast', 'Air Conditioning', 'Bicycles Provided', 'Walk to Promenade Beach'],
    rooms: [
      {
        id: 'hs-room-2',
        name: 'Garden Suite Villa',
        capacityAdults: 2,
        capacityChildren: 2,
        pricePerNight: 180,
        inventoryCount: 1,
        description: 'Antique four-poster bed facing central lily pond courtyard.',
        images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800']
      }
    ],
    specialOffers: [],
    dateOverrides: [],
    isPublished: true,
    isFeatured: false,
    createdAt: '2026-03-12'
  }
];

export const INITIAL_PACKAGES: TravelPackage[] = [
  {
    id: 'pkg-1',
    title: 'Exotic Bali Tropical Odyssey & Temple Trails',
    slug: 'exotic-bali-tropical-odyssey',
    destination: 'Bali, Indonesia',
    durationDays: 7,
    durationNights: 6,
    description: 'Immerse yourself in Bali’s iconic rice terraces, ancient cliffside temples, sunset beach clubs, and private villa stays with floating breakfast.',
    coverImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&q=80&w=1200'
    ],
    pricing: {
      perPersonRate: 1150,
      coupleRate: 2100,
      groupDiscountPercentage: 10
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Denpasar & Private Transfer to Ubud',
        description: 'Welcome flower garland greeting at Ngurah Rai Airport, private SUV transfer to Ubud luxury jungle resort.',
        activities: ['Airport VIP Greeter', 'Resort Check-In', 'Welcome Seafood Dinner'],
        mealsIncluded: ['Dinner']
      },
      {
        day: 2,
        title: 'Tegallalang Rice Terraces & Sacred Monkey Forest',
        description: 'Explore emerald rice paddies with private guide, experience the Bali swing, and tour historic temple complexes.',
        activities: ['Rice Field Guided Walk', 'Bali Swing Session', 'Ubud Royal Palace'],
        mealsIncluded: ['Breakfast', 'Lunch']
      },
      {
        day: 3,
        title: 'Uluwatu Sunset Temple & Kecak Fire Dance',
        description: 'Transfer to Seminyak ocean villa. Evening cliffside view of Uluwatu followed by dramatic Kecak cultural performance.',
        activities: ['Uluwatu Cliff Walk', 'Kecak Fire Performance', 'Jimbaran Bay Dinner'],
        mealsIncluded: ['Breakfast', 'Dinner']
      }
    ],
    inclusions: [
      '6 Nights Luxury Villa Accommodation',
      'Daily Breakfast & 3 Gourmet Dinners',
      'Private Chauffeur & English Speaking Guide',
      'All Sightseeing & Temple Entrance Tickets',
      'Complimentary 90-min Balinese Massage'
    ],
    exclusions: [
      'International Airfare',
      'Personal Travel Insurance',
      'Visa on Arrival Fees',
      'Alcoholic Beverages'
    ],
    pickupLocations: [
      'Ngurah Rai International Airport (DPS)',
      'Seminyak Hotel Pickup',
      'Sanur Ferry Terminal'
    ],
    isPublished: true,
    isFeatured: true,
    createdAt: '2026-02-15'
  },
  {
    id: 'pkg-2',
    title: 'Swiss Alps Glacier Express & Luxury Chalet Tour',
    slug: 'swiss-alps-glacier-express-tour',
    destination: 'Zermatt & St. Moritz, Switzerland',
    durationDays: 8,
    durationNights: 7,
    description: 'Ride the iconic Glacier Express panoramic train through snowy peaks, stay in Matterhorn view chalets, and indulge in fondue tasting sessions.',
    coverImage: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&q=80&w=1200'
    ],
    pricing: {
      perPersonRate: 2850,
      coupleRate: 5400,
      groupDiscountPercentage: 12
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Zurich & Transfer to Zermatt',
        description: 'First class train journey from Zurich Airport straight into car-free Alpine village of Zermatt.',
        activities: ['First Class Train Pass', 'Chalet Welcome Cocktail'],
        mealsIncluded: ['Dinner']
      },
      {
        day: 2,
        title: 'Gornergrat Railway & Matterhorn Viewing',
        description: 'Ascend 3,089 meters via cogwheel railway for breathtaking vistas of Matterhorn.',
        activities: ['Gornergrat Train Ride', 'Alpine fondue tasting'],
        mealsIncluded: ['Breakfast', 'Lunch']
      }
    ],
    inclusions: [
      '7 Nights 5-Star Alpine Hotel Stays',
      'Swiss Travel Pass First Class 8 Days',
      'Glacier Express Excellence Class Seat Reservation',
      'Daily Gourmet Breakfast'
    ],
    exclusions: [
      'Long-haul Flight Tickets',
      'Ski Gear Rental Equipment',
      'Personal Shopping'
    ],
    pickupLocations: [
      'Zurich Airport (ZRH)',
      'Geneva International Airport (GVA)'
    ],
    isPublished: true,
    isFeatured: true,
    createdAt: '2026-01-20'
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'bk-1001',
    bookingNumber: 'BK-8901',
    itemType: 'resort',
    itemId: 'resort-1',
    itemName: 'The Grand Azure Ocean Spa & Resort',
    itemLocation: 'North Malé Atoll, Maldives',
    itemImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=400',
    customerName: 'Victoria Harrison',
    customerEmail: 'victoria.harrison@example.com',
    customerPhone: '+1 (555) 234-5678',
    checkInDate: '2026-08-10',
    checkOutDate: '2026-08-15',
    adultsCount: 2,
    childrenCount: 1,
    assignedRoomOrVilla: 'Overwater Sunset Villa #104',
    status: 'confirmed',
    paymentStatus: 'paid',
    paymentMethod: 'Credit Card (Stripe)',
    subtotal: 4250,
    taxAmount: 765,
    discountAmount: 200,
    totalAmount: 4815,
    amountPaid: 4815,
    couponCodeApplied: 'HONEYMOON15',
    specialRequests: 'Honeymoon arrangement with rose petal bed decorations and late checkout at 3 PM.',
    createdAt: '2026-07-28 14:22'
  },
  {
    id: 'bk-1002',
    bookingNumber: 'BK-8902',
    itemType: 'resort',
    itemId: 'resort-2',
    itemName: 'Serengeti Mist Mountain Retreat',
    itemLocation: 'Ngorongoro Highlands, Tanzania',
    itemImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=400',
    customerName: 'David Sterling',
    customerEmail: 'd.sterling@techcorp.io',
    customerPhone: '+44 7700 900123',
    checkInDate: '2026-08-20',
    checkOutDate: '2026-08-24',
    adultsCount: 2,
    childrenCount: 0,
    assignedRoomOrVilla: 'Crater View Ridge Chalet #202',
    status: 'pending',
    paymentStatus: 'partial',
    paymentMethod: 'Bank Wire Transfer',
    subtotal: 2480,
    taxAmount: 446.4,
    discountAmount: 0,
    totalAmount: 2926.4,
    amountPaid: 1000,
    specialRequests: 'Vegetarian meals required. Interested in hot air balloon safari addon.',
    createdAt: '2026-07-29 09:10'
  },
  {
    id: 'bk-1003',
    bookingNumber: 'BK-8903',
    itemType: 'homestay',
    itemId: 'hs-1',
    itemName: 'Pine Tree Heritage Cottage & Orchards',
    itemLocation: 'Manali, Himachal Pradesh',
    itemImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=400',
    customerName: 'Ananya Deshmukh',
    customerEmail: 'ananya.d@gmail.com',
    customerPhone: '+91 98201 11223',
    checkInDate: '2026-08-01',
    checkOutDate: '2026-08-04',
    adultsCount: 4,
    childrenCount: 2,
    assignedRoomOrVilla: 'Full Heritage Orchard Cottage',
    status: 'confirmed',
    paymentStatus: 'paid',
    paymentMethod: 'UPI / Razorpay',
    subtotal: 360,
    taxAmount: 43.2,
    discountAmount: 36,
    totalAmount: 367.2,
    amountPaid: 367.2,
    couponCodeApplied: 'WELCOME10',
    createdAt: '2026-07-25 18:45'
  },
  {
    id: 'bk-1004',
    bookingNumber: 'BK-8904',
    itemType: 'package',
    itemId: 'pkg-1',
    itemName: 'Exotic Bali Tropical Odyssey & Temple Trails',
    itemLocation: 'Bali, Indonesia',
    itemImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=400',
    customerName: 'Siddharth & Meera Nair',
    customerEmail: 'siddharth.nair@outlook.com',
    customerPhone: '+91 98765 43210',
    checkInDate: '2026-09-10',
    checkOutDate: '2026-09-17',
    adultsCount: 2,
    childrenCount: 0,
    status: 'completed',
    paymentStatus: 'paid',
    paymentMethod: 'Credit Card (Stripe)',
    subtotal: 2100,
    taxAmount: 378,
    discountAmount: 100,
    totalAmount: 2378,
    amountPaid: 2378,
    createdAt: '2026-06-15 11:30'
  },
  {
    id: 'bk-1005',
    bookingNumber: 'BK-8905',
    itemType: 'resort',
    itemId: 'resort-3',
    itemName: 'Misty Woods Plantation & Eco Spa',
    itemLocation: 'Coorg, Karnataka',
    itemImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=400',
    customerName: 'Robert Vance',
    customerEmail: 'robert.vance@yahoo.com',
    customerPhone: '+1 (555) 987-6543',
    checkInDate: '2026-07-20',
    checkOutDate: '2026-07-23',
    adultsCount: 2,
    childrenCount: 0,
    assignedRoomOrVilla: 'Heritage Estate Cottage #12',
    status: 'cancelled',
    paymentStatus: 'refunded',
    paymentMethod: 'PayPal',
    subtotal: 720,
    taxAmount: 129.6,
    discountAmount: 0,
    totalAmount: 849.6,
    amountPaid: 0,
    specialRequests: 'Cancelled due to flight rescheduling.',
    createdAt: '2026-07-10 16:00'
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    name: 'Victoria Harrison',
    email: 'victoria.harrison@example.com',
    phone: '+1 (555) 234-5678',
    city: 'New York',
    country: 'United States',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    loyaltyTier: 'Gold',
    loyaltyPoints: 14500,
    totalBookings: 4,
    totalSpent: 12450,
    isBlocked: false,
    joinedDate: '2025-04-12',
    notes: 'VIP customer. Prefers top floor ocean view villas and high feather pillows.'
  },
  {
    id: 'cust-2',
    name: 'David Sterling',
    email: 'd.sterling@techcorp.io',
    phone: '+44 7700 900123',
    city: 'London',
    country: 'United Kingdom',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    loyaltyTier: 'Silver',
    loyaltyPoints: 6200,
    totalBookings: 2,
    totalSpent: 5850,
    isBlocked: false,
    joinedDate: '2025-09-08'
  },
  {
    id: 'cust-3',
    name: 'Ananya Deshmukh',
    email: 'ananya.d@gmail.com',
    phone: '+91 98201 11223',
    city: 'Mumbai',
    country: 'India',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    loyaltyTier: 'Platinum',
    loyaltyPoints: 28400,
    totalBookings: 7,
    totalSpent: 18900,
    isBlocked: false,
    joinedDate: '2024-11-20',
    notes: 'Frequent weekend traveler to mountain retreats.'
  },
  {
    id: 'cust-4',
    name: 'Robert Vance',
    email: 'robert.vance@yahoo.com',
    phone: '+1 (555) 987-6543',
    city: 'Chicago',
    country: 'United States',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    loyaltyTier: 'Bronze',
    loyaltyPoints: 800,
    totalBookings: 1,
    totalSpent: 850,
    isBlocked: false,
    joinedDate: '2026-05-01'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    propertyType: 'resort',
    propertyId: 'resort-1',
    propertyName: 'The Grand Azure Ocean Spa & Resort',
    customerName: 'Victoria Harrison',
    customerEmail: 'victoria.harrison@example.com',
    customerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    title: 'Absolute Paradise on Earth!',
    comment: 'The overwater villa surpassed every dream. Watching manta rays right beneath our glass floor while having morning espresso was unforgettable. Butler Hassan was flawless.',
    status: 'approved',
    adminReply: {
      replyText: 'Dear Victoria, thank you for your radiant praise! We are delighted Hassan made your stay so special. Warm regards from the Grand Azure family.',
      repliedBy: 'Elena Rostova (Property Manager)',
      repliedAt: '2026-07-28 16:30'
    },
    createdAt: '2026-07-28 10:15'
  },
  {
    id: 'rev-2',
    propertyType: 'homestay',
    propertyId: 'hs-1',
    propertyName: 'Pine Tree Heritage Cottage & Orchards',
    customerName: 'Ananya Deshmukh',
    customerEmail: 'ananya.d@gmail.com',
    customerAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    title: 'Warm hospitality & delicious apple pies!',
    comment: 'Captain Sharma and his family welcomed us like old friends. The bonfire night with live acoustic guitar under snow-capped peaks was magical.',
    status: 'approved',
    createdAt: '2026-07-26 12:00'
  },
  {
    id: 'rev-3',
    propertyType: 'resort',
    propertyId: 'resort-3',
    propertyName: 'Misty Woods Plantation & Eco Spa',
    customerName: 'Samir Patel',
    customerEmail: 'samir.p@tech.com',
    rating: 4,
    title: 'Great coffee tour, Wi-Fi was spotty in lower cottages',
    comment: 'Overall beautiful estate and peaceful atmosphere. Spa treatments were 10/10. However, mobile connectivity was very weak in Cottage 14.',
    status: 'pending',
    createdAt: '2026-07-29 07:45'
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    id: 'cp-1',
    code: 'WELCOME10',
    description: '10% instant discount for first time guests',
    discountType: 'percentage',
    discountValue: 10,
    minBookingValue: 300,
    validFrom: '2026-01-01',
    validTo: '2026-12-31',
    usageLimit: 500,
    usageCount: 142,
    active: true
  },
  {
    id: 'cp-2',
    code: 'LUXURY200',
    description: '$200 flat discount on bookings above $2,000',
    discountType: 'fixed',
    discountValue: 200,
    minBookingValue: 2000,
    validFrom: '2026-06-01',
    validTo: '2026-09-30',
    usageLimit: 100,
    usageCount: 38,
    active: true
  },
  {
    id: 'cp-3',
    code: 'MONSOON20',
    description: '20% off on monsoon eco-resort stays',
    discountType: 'percentage',
    discountValue: 20,
    minBookingValue: 500,
    validFrom: '2026-07-01',
    validTo: '2026-09-30',
    usageLimit: 200,
    usageCount: 65,
    active: true
  }
];

export const INITIAL_CMS: CMSContent = {
  heroSlides: [
    {
      id: 'hs-1',
      headline: 'Discover Unrivaled Luxury Stays & Exotic Escapes',
      subtitle: 'Handpicked ocean resorts, private mountain homestays, and curated global travel experiences.',
      imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1600',
      ctaText: 'Explore Collection',
      ctaLink: '/resorts',
      active: true
    },
    {
      id: 'hs-2',
      headline: 'Awaken in the Heart of Nature',
      subtitle: 'Experience authentic homestays surrounded by coffee plantations & heritage apple orchards.',
      imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1600',
      ctaText: 'Book Homestays',
      ctaLink: '/homestays',
      active: true
    }
  ],
  aboutUs: {
    heading: 'Redefining Hospitality for the Discerning Traveler',
    story: 'Founded in 2020, Luxury Stays & Tours was born from a passion for authentic travel. We curate only top 1% rated luxury resorts and warm heritage homestays around the globe.',
    mission: 'To craft seamless, high-touch travel journeys that respect local cultures and preserve natural sanctuaries.',
    establishedYear: 2020,
    happyGuestsCount: 48500,
    resortsCount: 120,
    awardsWon: 18
  },
  contactDetails: {
    primaryPhone: '+1 (800) 589-7829',
    supportEmail: 'concierge@luxurystays.com',
    whatsappNumber: '+1 (800) 589-7829',
    officeAddress: '750 Fifth Avenue, Suite 2400, New York, NY 10019',
    supportHours: '24/7 Dedicated Concierge Desk',
    facebookUrl: 'https://facebook.com/luxurystays',
    instagramUrl: 'https://instagram.com/luxurystays',
    twitterUrl: 'https://twitter.com/luxurystays'
  },
  faqs: [
    {
      id: 'faq-1',
      category: 'Booking & Payments',
      question: 'What cancellation policy applies to resort bookings?',
      answer: 'Full refunds are guaranteed if cancelled 14 days prior to check-in. Within 14 days, a 50% credit voucher is issued.'
    },
    {
      id: 'faq-2',
      category: 'Homestays',
      question: 'Are meals included in homestay stays?',
      answer: 'Most homestays include organic farm-fresh breakfast. Lunch and dinner can be prepared on request by resident hosts.'
    }
  ],
  privacyPolicy: 'We respect your personal privacy. We collect guest contact details purely for processing reservations, security verification, and customizing concierge services. We never sell guest records to third party advertisers.',
  termsConditions: 'By completing a reservation on Luxury Stays & Tours, guest agrees to abide by check-in times (2:00 PM) and property guidelines. Damage deposits may be requested by individual resort hosts at check-in.',
  footerContent: {
    aboutText: 'Luxury Stays & Tours is a premier global hospitality portal offering verified luxury resorts, authentic heritage homestays, and tailor-made travel packages.',
    copyrightNotice: '© 2026 Luxury Stays & Tours Inc. All Rights Reserved.',
    newsletterHeadline: 'Subscribe to receive private member rates & seasonal deals.'
  }
};

export const INITIAL_SETTINGS: Settings = {
  general: {
    siteTitle: 'Luxury Stays & Tours Admin Portal',
    tagline: 'Global Hospitality Management System',
    logoUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=100',
    currencyCode: 'INR',
    currencySymbol: '₹',
    timezone: 'IST (UTC+05:30)'
  },
  paymentGateways: {
    razorpay: {
      name: 'Razorpay (Cards, UPI, Netbanking)',
      enabled: true,
      testMode: true,
      publicKey: 'rzp_test_9A8x7B6C5D',
      secretKey: '••••••••••••••••••••'
    },
    stripe: {
      name: 'Stripe (Global Credit & Debit Cards)',
      enabled: true,
      testMode: true,
      publicKey: 'pk_test_51MzX9Y8Z7A6B5C4D',
      secretKey: '••••••••••••••••••••'
    },
    paypal: {
      name: 'PayPal Express Checkout',
      enabled: false,
      testMode: true,
      publicKey: 'client_id_paypal_test_123',
      secretKey: '••••••••••••••••••••'
    }
  },
  emailTemplates: [
    {
      id: 'et-1',
      name: 'Booking Confirmation Email',
      subject: 'Reservation Confirmed - {booking_number} | {property_name}',
      body: 'Dear {guest_name},\n\nThank you for booking with Luxury Stays! Your reservation for {property_name} ({check_in} to {check_out}) has been confirmed.\n\nTotal Paid: {amount}\nAssigned Accommodation: {room_name}\n\nWarm regards,\nLuxury Stays Concierge Team'
    },
    {
      id: 'et-2',
      name: 'Welcome Email for New Customers',
      subject: 'Welcome to Luxury Stays Club, {guest_name}!',
      body: 'Dear {guest_name},\n\nWelcome to our exclusive hospitality community. Enjoy 10% off your first stay using code WELCOME10.\n\nBest regards,\nAlexander Wright, CEO'
    }
  ],
  smsWhatsApp: {
    provider: 'Twilio / WhatsApp Business Cloud API',
    apiKey: 'SK_live_8901238491028391',
    senderId: 'LUXSTAY',
    autoSendBookingConfirmationSMS: true,
    autoSendWhatsAppAlerts: true
  },
  tax: {
    gstPercentageLuxuryResorts: 18,
    gstPercentageHomestays: 12,
    taxRegistrationNumber: 'TAX-US-9823019283-A',
    pricesIncludeTax: false
  },
  notifications: {
    adminEmailAlerts: true,
    notifyOnNewBooking: true,
    notifyOnCancellation: true,
    notifyOnLowAvailability: true,
    alertEmail: 'alerts@luxurystays.com'
  }
};

export const INITIAL_NOTIFICATIONS: SystemNotification[] = [
  {
    id: 'notif-1',
    title: 'New Booking Received',
    message: 'Victoria Harrison booked Grand Azure Resort for ₹4,815 (#BK-8901)',
    timestamp: '10 minutes ago',
    type: 'booking',
    read: false,
    linkTab: 'bookings'
  },
  {
    id: 'notif-2',
    title: 'New Pending Review',
    message: 'Samir Patel submitted a 4-star review for Misty Woods Plantation.',
    timestamp: '2 hours ago',
    type: 'review',
    read: false,
    linkTab: 'reviews'
  },
  {
    id: 'notif-3',
    title: 'Deposit Received',
    message: '₹1,000 partial payment received for booking #BK-8902.',
    timestamp: '5 hours ago',
    type: 'payment',
    read: true,
    linkTab: 'bookings'
  },
  {
    id: 'notif-4',
    title: 'Cancellation Notice',
    message: 'Booking #BK-8905 was cancelled. Refund processed via PayPal.',
    timestamp: '1 day ago',
    type: 'cancellation',
    read: true,
    linkTab: 'bookings'
  }
];
