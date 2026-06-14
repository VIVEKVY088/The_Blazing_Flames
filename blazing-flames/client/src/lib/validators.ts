import { z } from 'zod';

export const reservationSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50),
  phone: z
    .string()
    .regex(/^[+]?[\d\s-]{10,15}$/, 'Please enter a valid phone number'),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  guests: z
    .number()
    .min(1, 'At least 1 guest')
    .max(20, 'Maximum 20 guests'),
});

export const reviewSchema = z.object({
  customerName: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(50),
  rating: z.number().min(1).max(5),
  comment: z.string().min(10, 'Review must be at least 10 characters').max(500),
});

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const menuItemSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  category: z.enum(['starter', 'main', 'dessert', 'drink']),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  price: z.number().min(1, 'Price must be at least 1'),
  isPopular: z.boolean().default(false),
});