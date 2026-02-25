const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export async function api<T>(
  path: string,
  options: RequestInit & { token?: string } = {}
): Promise<T> {
  const { token, ...init } = options;
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(init.headers as object),
  };
  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${path}`, { ...init, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || data.errors ? JSON.stringify(data.errors) : 'Request failed');
  }
  return data as T;
}

export const auth = {
  register: (data: { name: string; email: string; password: string; password_confirmation: string }) =>
    api<{ user: User; token: string }>('/register', { method: 'POST', body: JSON.stringify(data) }),

  login: (data: { email: string; password: string }) =>
    api<{ user: User; token: string }>('/login', { method: 'POST', body: JSON.stringify(data) }),

  logout: (token: string) =>
    api('/logout', { method: 'POST', token }),

  user: (token: string) =>
    api<{ id: number; name: string; email: string; profile?: Profile }>('/user', { token }),
};

export const profiles = {
  search: (params?: Record<string, string | number>) => {
    const q = new URLSearchParams(
      Object.entries(params || {}).map(([k, v]) => [k, String(v)])
    ).toString();
    return api<{ data: Profile[]; current_page: number; last_page: number }>(
      `/profiles${q ? `?${q}` : ''}`
    );
  },

  get: (id: number) =>
    api<Profile>(`/profiles/${id}`),

  update: (data: Partial<Profile>, token: string) =>
    api<Profile>('/profile', { method: 'PUT', body: JSON.stringify(data), token }),
};

export interface User {
  id: number;
  name: string;
  email: string;
  profile?: Profile;
}

export interface Profile {
  id: number;
  user_id: number;
  user?: User;
  gender: string;
  date_of_birth: string | null;
  marital_status: string;
  religion: string | null;
  caste: string | null;
  sub_caste: string | null;
  education: string | null;
  occupation: string | null;
  income: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  about: string | null;
  phone: string | null;
  profile_photo: string | null;
  profile_complete: boolean;
}
