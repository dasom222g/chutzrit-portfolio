import type { Lecture, Testimonial } from '@/types/notion'

const BASE = '/api'

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  return res.json()
}

export const api = {
  getLectures: () => request<{ data: Lecture[] }>('/content/lectures'),
  getTestimonials: () => request<{ data: Testimonial[] }>('/content/testimonials'),

  submitContact: (body: {
    name: string
    email: string
    inquiry_type: '개인수강' | '기업출강' | '공동기획'
    message: string
  }) => request<{ success: boolean; message: string }>('/contact', { method: 'POST', body: JSON.stringify(body) }),

  subscribe: (email: string) =>
    request<{ success: boolean; message: string }>('/subscribe', { method: 'POST', body: JSON.stringify({ email }) }),
}