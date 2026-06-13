export interface Hotel {
  id: string;
  name: string;
  location: string;
  address: string;
  rating: number;
  reviewsCount: number;
  featuredImage: string;
  images: string[];
  description: string;
  amenities: string[];
  basePrice: number;
  featured: boolean;
}

export interface Room {
  id: string;
  hotelId: string;
  name: string;
  type: 'standard' | 'deluxe' | 'suite' | 'penthouse';
  price: number;
  capacity: number;
  beds: string;
  size: number; // in sq meters
  amenities: string[];
  images: string[];
  description: string;
}

export interface BookingDetails {
  checkIn: string;
  checkOut: string;
  guests: number;
  guestName: string;
  email: string;
  phone: string;
  specialRequests?: string;
  paymentMethod: string;
}

export interface Reservation {
  id: string;
  hotelId: string;
  hotelName: string;
  hotelLocation: string;
  hotelImage: string;
  roomId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  guestName: string;
  email: string;
  phone: string;
  specialRequests?: string;
  totalPrice: number;
  nights: number;
  bookingDate: string;
  status: 'confirmed' | 'cancelled';
  bookingReference: string;
}
