export interface MenuItem {
  _id: string;
  name: string;
  category: 'starter' | 'main' | 'dessert' | 'drink';
  description: string;
  price: number;
  image: string;
  isPopular: boolean;
  createdAt: string;
}

export interface Reservation {
  _id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface Review {
  _id: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ReservationFormData {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
}

export interface ReviewFormData {
  customerName: string;
  rating: number;
  comment: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface MenuItemFormData {
  name: string;
  category: 'starter' | 'main' | 'dessert' | 'drink';
  description: string;
  price: number;
  image?: File;
  isPopular: boolean;
}