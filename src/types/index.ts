export interface User {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  university?: string;
  bio?: string;
  listings_count?: number;
  followers_count?: number;
  created_at: string;
}

export type ListingCategory = 'all' | 'business' | 'accommodation' | 'tutoring' | 'marketplace' | 'events';

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  price_type: 'fixed' | 'auction';
  category: ListingCategory;
  images: string[];
  location: string;
  seller_id: string;
  seller?: User;
  is_featured?: boolean;
  is_favorited?: boolean;
  views_count?: number;
  created_at: string;
  updated_at: string;
  listing_fee?: number; // Calculated fee at creation
}

export interface Event {
  id: string;
  title: string;
  description: string;
  image_url: string;
  date: string;
  time: string;
  location: string;
  organizer: string;
  category: 'party' | 'networking' | 'academic' | 'sports' | 'cultural';
  attendees_count?: number;
  created_at: string;
}

export interface Deal {
  id: string;
  title: string;
  description: string;
  image_url: string;
  discount_percentage: number;
  business_name: string;
  valid_until: string;
  category: string;
  promo_code?: string;
  created_at: string;
}

export interface Message {
  id: string;
  sender_id: string;
  receiver_id: string;
  listing_id?: string;
  content: string;
  is_read: boolean;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'listing' | 'message' | 'deal' | 'event';
  is_read: boolean;
  related_id?: string;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  slug: string;
}
