import { MenuItem, Reservation, Review, ReservationFormData, ReviewFormData, LoginFormData } from '@/types';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function fetchAPI<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const token = localStorage.getItem('bf-token');
  const headers: HeadersInit = {
    ...(options?.headers || {}),
  };

  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  if (!(options?.body instanceof FormData)) {
    (headers as Record<string, string>)['Content-Type'] = 'application/json';
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'API request failed');
  }

  return data as T;
}

// Auth
export const authApi = {
  login: (data: LoginFormData) =>
    fetchAPI<{ token: string; message: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

// Menu
export const menuApi = {
  getAll: () => fetchAPI<MenuItem[]>('/menu'),
  create: (data: FormData) =>
    fetchAPI<MenuItem>('/menu', {
      method: 'POST',
      body: data,
    }),
  update: (id: string, data: FormData) =>
    fetchAPI<MenuItem>(`/menu/${id}`, {
      method: 'PUT',
      body: data,
    }),
  delete: (id: string) =>
    fetchAPI<{ message: string }>(`/menu/${id}`, {
      method: 'DELETE',
    }),
};

// Reservations
export const reservationApi = {
  create: (data: ReservationFormData) =>
    fetchAPI<Reservation>('/reservations', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getAll: () => fetchAPI<Reservation[]>('/reservations'),
  updateStatus: (id: string, status: string) =>
    fetchAPI<Reservation>(`/reservations/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
};

// Reviews
export const reviewApi = {
  getAll: () => fetchAPI<Review[]>('/reviews'),
  create: (data: ReviewFormData) =>
    fetchAPI<Review>('/reviews', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    fetchAPI<{ message: string }>(`/reviews/${id}`, {
      method: 'DELETE',
    }),
};