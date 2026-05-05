export interface Lecture {
  id: string
  title: string
  platform: string
  period: string
  students?: string
  hours?: string
  description: string
  is_public: boolean
  order: number
}

export interface Testimonial {
  id: string
  nickname: string
  content: string
  lecture_name: string
  is_public: boolean
  order: number
}