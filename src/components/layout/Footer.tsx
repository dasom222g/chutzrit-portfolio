import { INSTRUCTOR } from '@/constants/instructor'

export default function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="section-container flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-text-muted text-sm">© 2026 {INSTRUCTOR.name}. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href={INSTRUCTOR.youtubeUrl} target="_blank" rel="noopener noreferrer"
            className="text-text-muted hover:text-primary text-sm transition-colors">
            YouTube {INSTRUCTOR.youtube}
          </a>
          <a href={`mailto:${INSTRUCTOR.email}`}
            className="text-text-muted hover:text-primary text-sm transition-colors">
            {INSTRUCTOR.email}
          </a>
        </div>
      </div>
    </footer>
  )
}