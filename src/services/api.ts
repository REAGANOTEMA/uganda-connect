const BASE_URL = import.meta.env.VITE_API_URL || '/api';

interface Credentials { email: string; password: string; }

export async function loginApi(creds: Credentials) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(creds),
  });
  if (!res.ok) throw new Error('Login failed');
  return res.json();
}

export async function registerApi(data: any) {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Registration failed');
  return res.json();
}

export async function fetchMPs(token: string) {
  const res = await fetch(`${BASE_URL}/mp-profiles`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error('Unable to fetch MPs');
  return res.json();
}

export async function fetchMPProfile(id: number, token: string) {
  const res = await fetch(`${BASE_URL}/mp-profiles/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error('Unable to fetch profile');
  return res.json();
}
