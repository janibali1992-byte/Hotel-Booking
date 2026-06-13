import { Hotel, Room } from '../types';

export const HOTELS: Hotel[] = [
  {
    id: 'h1',
    name: 'The Grand Luminary Resort',
    location: 'Amalfi Coast, Italy',
    address: 'Via Cristoforo Colombo, 42, 84017 Positano SA, Italy',
    rating: 4.9,
    reviewsCount: 312,
    featuredImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80',
    ],
    description: 'Perched on the majestic cliffs of the Amalfi Coast, The Grand Luminary Resort combines timeless Italian architecture with modern luxury. Enjoy panoramic views of the turquoise Mediterranean Sea, dine at our Michelin-starred restaurant, and relax in our private infinity pool overlooking the bay.',
    amenities: ['Ocean View', 'Private Beach', 'Infinity Pool', 'Spa & Wellness', 'Free Wi-Fi', 'Michelin Star Dining', 'Fitness Center', 'Valet Parking'],
    basePrice: 380,
    featured: true,
  },
  {
    id: 'h2',
    name: 'Alpine Timber Lodge & Spa',
    location: 'Aspen, Colorado',
    address: '100 E Dean St, Aspen, CO 81611, United States',
    rating: 4.8,
    reviewsCount: 184,
    featuredImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80',
    ],
    description: 'An elegant ski-in/ski-out timber sanctuary at the base of the Aspen Highlands. Experience true rustic luxury with floor-to-ceiling stone fireplaces, fine local cuisine, state-of-the-art spa treatments, and warm, unmatched Colorado hospitality.',
    amenities: ['Mountain View', 'Ski-in/Ski-out', 'Indoor Heated Pool', 'Hot Tub', 'Full-service Spa', 'Fireplace Room', 'Shuttle Service', 'Ski Valet'],
    basePrice: 290,
    featured: true,
  },
  {
    id: 'h3',
    name: 'Sovereign City Oasis',
    location: 'Tokyo, Japan',
    address: '1 Chome-1-1 Otemachi, Chiyoda City, Tokyo 100-0004, Japan',
    rating: 4.7,
    reviewsCount: 224,
    featuredImage: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
    ],
    description: 'A serene haven rising above the neon energy of Tokyo. Blending classic Japanese minimalism with soaring modern high-rise elegance, Sovereign City Oasis is minutes from the Imperial Palace and key subway lines, offering a perfect base for both business and leisure explorers.',
    amenities: ['Skyline View', 'Subway Access', 'Indoor Lap Pool', 'Sky Lounge & Bar', 'Tea Room', 'Free Wi-Fi', 'Japanese Baths', 'Gym'],
    basePrice: 240,
    featured: false,
  },
  {
    id: 'h4',
    name: 'The Palms Sands Beach Club',
    location: 'Maldives',
    address: 'Villingili Island, Addu Atoll 19020, Maldives',
    rating: 4.95,
    reviewsCount: 419,
    featuredImage: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1200&q=80',
    ],
    description: 'Escape to a secluded tropical paradise. Enjoy crystal-clear turquoise waters, private overwater bungalows with personal slide access, vibrant coral reefs right beneath your feet, and world-class culinary experiences crafted by private island chefs.',
    amenities: ['Overwater Rooms', 'Private Beach', 'Coral Reef Access', 'All-inclusive Dining', 'Free Wi-Fi', 'Spa', 'Snorkeling Gear', 'Airport Transfer'],
    basePrice: 520,
    featured: true,
  },
  {
    id: 'h5',
    name: 'The Greenwich Heritage Mansion',
    location: 'London, United Kingdom',
    address: 'Park Vista, Greenwich, London SE10 9LZ, United Kingdom',
    rating: 4.6,
    reviewsCount: 142,
    featuredImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1549294413-26f195afcbce?auto=format&fit=crop&w=1200&q=80',
    ],
    description: 'Step into history inside an exquisitely restored Victorian mansion in the heart of Greenwich. Steeped in character, our boutique rooms feature fine antique furnishings, classic high ceilings, roll-top bathtubs, and a warm British afternoon tea parlor.',
    amenities: ['City View', 'Historic Building', 'English Tea Room', 'Library Lounge', 'Free Wi-Fi', 'Gym', 'Bar Garden', 'Bicycle Rentals'],
    basePrice: 190,
    featured: false,
  }
];

export const ROOMS: Room[] = [
  // Rooms for h1: The Grand Luminary Resort
  {
    id: 'r1_1',
    hotelId: 'h1',
    name: 'Classic Superior Room',
    type: 'standard',
    price: 380,
    capacity: 2,
    beds: '1 King Bed',
    size: 28,
    amenities: ['Sea View Balcony', 'Minibar', 'Espresso Machine', 'Air Conditioning', 'Plush Bathrobes', 'Bose Sound System'],
    images: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Our starter room option features a private balcony with standard side-facing views of the beautiful coastal cliffs, equipped with handpicked traditional ceramics and high-end modern comforts.',
  },
  {
    id: 'r1_2',
    hotelId: 'h1',
    name: 'Luminary Ocean View Suite',
    type: 'suite',
    price: 590,
    capacity: 3,
    beds: '1 Super King Bed, 1 Sofa Bed',
    size: 55,
    amenities: ['Panoramic Sea View', 'Private Hot Tub', 'Terrace with Lounge', 'Living Area', 'Espresso Machine', 'Luxury Bath Amenities', 'Complimentary Champagne'],
    images: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Our hallmark suite provides breathtaking, front-row panoramic views of Positano. Relax on the sprawling private terrace complete with a heated jacuzzi and luxury sun loungers.',
  },
  {
    id: 'r1_3',
    hotelId: 'h1',
    name: 'Royal Amalfi Penthouse',
    type: 'penthouse',
    price: 980,
    capacity: 4,
    beds: '2 King Beds',
    size: 110,
    amenities: ['Ultimate High Ground Sea View', 'Private Infinity Plunge Pool', 'Butler Service', 'Dining Area', 'Walk-in Wardrobes', 'Premium Bar Set', 'Daily Spa Treatments'],
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'The pinnacle of Italian coastal luxury. Occupying the entire top level, this opulent residence offers unparalleled 360-degree views, a private infinity-edge plunge pool, and continuous bespoke butler service.',
  },

  // Rooms for h2: Alpine Timber Lodge & Spa
  {
    id: 'r2_1',
    hotelId: 'h2',
    name: 'Traditional Aspen Cabin Room',
    type: 'standard',
    price: 290,
    capacity: 2,
    beds: '1 Queen Bed',
    size: 32,
    amenities: ['Forest View', 'Stone Fireplace', 'Heated Bathroom Floor', 'High-Speed Wi-Fi', 'Flatscreen Smart TV', 'Organic Skincare'],
    images: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Cozy up in a rustic, solid-pine cabin room. Spot mountain deer outside your large double-glazed windows and enjoy the soothing crackle of the wood-burning stone fireplace.',
  },
  {
    id: 'r2_2',
    hotelId: 'h2',
    name: 'Highlands Deluxe Family Studio',
    type: 'deluxe',
    price: 440,
    capacity: 4,
    beds: '2 Queen Beds',
    size: 48,
    amenities: ['Mountain Peaks View', 'Kitchenette', 'Private Balcony', 'Deep Soaking Tub', 'Pillow Menu', 'Bose Speaker Bar'],
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Spacious and superbly appointed for active families or small groups. Features a handy quartz countertop kitchen with premium induction hobs and a balcony looking out towards Aspen Highlands.',
  },
  {
    id: 'r2_3',
    hotelId: 'h2',
    name: 'The Summit Spa Suite',
    type: 'suite',
    price: 680,
    capacity: 2,
    beds: '1 Master King Bed',
    size: 72,
    amenities: ['360 Slope View', 'Private Sauna & Steam Bed', 'Freestanding Copper Bath', 'Complimentary Massages', 'Champagne Bar', 'Ski Concierge Access'],
    images: [
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'The ultimate physical rejuvenation package. Standard features include an in-room organic cedar sauna, a freestanding copper soaking bathtub, and views directly over Aspen’s golden ski runs.',
  },

  // Rooms for h3: Sovereign City Oasis
  {
    id: 'r3_1',
    hotelId: 'h3',
    name: 'Zen Minimalist Superior',
    type: 'standard',
    price: 240,
    capacity: 2,
    beds: '1 Double Bed',
    size: 24,
    amenities: ['City Skyline View', 'Shoji Paper Accents', 'Tatami Area', 'Haiku Audio System', 'Yukata Robes', 'Soaking Rainshower'],
    images: [
      'https://images.unsplash.com/photo-1611891404114-50907903642a?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A masterpiece of sleek spatial optimization. Unwind in a Japanese-styled tatami sit-down corner while watching the city skyline drift past your triple-glazed bay windows.',
  },
  {
    id: 'r3_2',
    hotelId: 'h3',
    name: 'Sovereign Skyline Suite',
    type: 'suite',
    price: 410,
    capacity: 3,
    beds: '1 King Bed, 1 Futon',
    size: 50,
    amenities: ['Unobstructed Tokyo Tower View', 'Traditional Japanese Bath', 'Spacious Lounge Area', 'Nespresso Premium Maker', 'Luxury Silk Slippers', 'Smart Toilet System'],
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Immerse yourself in spectacular views of either Mount Fuji or the glowing Tokyo Tower. Features raw cedar woods, premium sliding shoji panels, and local handcrafted teas.',
  },

  // Rooms for h4: The Palms Sands Beach Club
  {
    id: 'r4_1',
    hotelId: 'h4',
    name: 'Sunset Water Villa',
    type: 'suite',
    price: 520,
    capacity: 2,
    beds: '1 Custom King Bed',
    size: 68,
    amenities: ['Direct Lagoon Steps', 'Glass Floor Viewing Panel', 'Overwater Hammock', 'Sundeck with Loungers', 'Free Snorkeling Rental', 'Tropical Outdoor Shower'],
    images: [
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Step directly from your private outdoor sundeck into the sparkling pool-warm ocean water. Features a beautiful secure glass panel embedded in the bedroom floor to view neon reef fish passing below.',
  },
  {
    id: 'r4_2',
    hotelId: 'h4',
    name: 'Imperial Ocean-Slide Lagoon Villa',
    type: 'penthouse',
    price: 890,
    capacity: 4,
    beds: '2 King Beds',
    size: 105,
    amenities: ['Waterslide into Lagoon', 'Private Freshwater Plunge Pool', 'Outdoor Daybed Cabana', 'Pre-stocked Wine Bar', 'Complimentary Jet Ski Ride', 'Personal Jet Ski Dock'],
    images: [
      'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'An ultimate bucket-list island experience. Standard layout features a beautiful curved water slide that launches you from the top deck straight into the coral lagoon, a private splash pool, and gorgeous sunlit loungers.',
  },

  // Rooms for h5: The Greenwich Heritage Mansion
  {
    id: 'r5_1',
    hotelId: 'h5',
    name: 'Victorian Parlor Standard',
    type: 'standard',
    price: 190,
    capacity: 2,
    beds: '1 Queen Bed',
    size: 26,
    amenities: ['Park View', 'Antique Roll-top Desk', 'Original Fireplace Mantel', 'Selection of Teas & Biscuits', 'Luxury Rainshower'],
    images: [
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Brimming with character, this cozy chamber features an original beautifully carved Victorian marble fireplace mantel, custom oil paintings, and beautiful views of Greenwich Park.',
  },
  {
    id: 'r5_2',
    hotelId: 'h5',
    name: 'The Greenwich Admiral Suite',
    type: 'suite',
    price: 320,
    capacity: 3,
    beds: '1 King Bed, 1 Daybed',
    size: 46,
    amenities: ['Garden View', 'Deep Roll-top Cast Iron Tub', 'Plush Silk Dressing Gowns', 'Decanter of Sherry', 'Curated Book Library'],
    images: [
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'An expansive parlor and bedroom combo that honors maritime history. Soak in a grand freestanding cast-iron clawfoot bath with fine English lavender essential oils, then lounge with a book from our curated collection.',
  }
];
