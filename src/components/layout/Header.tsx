import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { INSTRUCTOR } from '@/constants/instructor'

const NAV = [
  { label: '소개', href: '#about' },
  { label: '강의', href: '#lectures' },
  { label: '경력', href: '#achievements' },
  { label: '후기', href: '#testimonials' },
  { label: '문의', href: '#contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-background/80 backdrop-blur-md border-b border-border' : ''
      }`}
    >
      <div className="section-container flex items-center justify-between h-16">
        <a href="#" className="text-lg font-bold gradient-text">{INSTRUCTOR.name}</a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-text-muted hover:text-text text-sm transition-colors">
              {n.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a href="#lectures" className="btn-secondary text-sm py-2">강의 살펴보기</a>
          <a href="#contact" className="btn-primary text-sm py-2">기업 출강 문의</a>
        </div>

        {/* Mobile menu */}
        <button className="md:hidden text-text-muted" onClick={() => setOpen(!open)} aria-label="메뉴">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-surface border-b border-border px-4 pb-4"
        >
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}
              className="block py-3 text-text-muted hover:text-text text-sm border-b border-border last:border-0">
              {n.label}
            </a>
          ))}
          <div className="flex flex-col gap-2 mt-4">
            <a href="#lectures" className="btn-secondary text-sm text-center py-2.5">강의 살펴보기</a>
            <a href="#contact" className="btn-primary text-sm text-center py-2.5">기업 출강 문의</a>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}