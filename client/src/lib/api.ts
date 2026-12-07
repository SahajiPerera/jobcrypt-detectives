const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

type ApiSuccess<T> = { success: true; data: T };
type ApiFailure = { success: false; error: { message: string; code: string } };

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const json: ApiSuccess<T> | ApiFailure = await res.json();
  if (!json.success) throw new Error(json.error.message);
  return json.data;
}
