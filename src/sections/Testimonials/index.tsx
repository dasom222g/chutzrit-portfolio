import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollAnimation, FADE_UP, STAGGER } from '@/hooks/useScrollAnimation'
import { api } from '@/lib/api'
import type { Testimonial } from '@/types/notion'

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [idx, setIdx] = useState(0)
  const [ref, controls] = useScrollAnimation()

  useEffect(() => {
    api.getTestimonials()
      .then((r) => setTestimonials(r.data))
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (testimonials.length <= 1) return
    const timer = setInterval(() => setIdx((i) => (i + 1) % testimonials.length), 6000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  const current = testimonials[idx]

  return (
    <section id="testimonials" className="section-padding bg-surface/30">
      <div className="section-container">
        <motion.div ref={ref} initial="hidden" animate={controls} variants={STAGGER}>
          <motion.p variants={FADE_UP} className="section-label mb-3">Testimonials</motion.p>
          <motion.h2 variants={FADE_UP} className="text-h1 font-bold text-text mb-12">수강생 후기</motion.h2>

          {current && (
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl mx-auto"
              >
                <div className="card border-primary/20 relative">
                  <span className="absolute top-6 left-6 text-5xl text-primary/20 font-serif leading-none">"</span>
                  <p className="text-text leading-relaxed text-lg pt-8 px-4 pb-4">{current.content}</p>
                  <div className="flex items-center gap-3 mt-6 pt-6 border-t border-border">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                      {current.nickname[0]}
                    </div>
                    <div>
                      <p className="text-text font-semibold text-sm">{current.nickname}</p>
                      <p className="text-text-muted text-xs">{current.lecture_name}</p>
                    </div>
                  </div>
                </div>

                {testimonials.length > 1 && (
                  <div className="flex justify-center gap-2 mt-6">
                    {testimonials.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setIdx(i)}
                        className={`w-2 h-2 rounded-full transition-all ${i === idx ? 'bg-primary w-6' : 'bg-border-hover'}`}
                        aria-label={`후기 ${i + 1}`}
                      />
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </motion.div>
      </div>
    </section>
  )
}