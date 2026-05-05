import { motion } from 'framer-motion'
import { useScrollAnimation, FADE_UP, STAGGER } from '@/hooks/useScrollAnimation'
import { INSTRUCTOR } from '@/constants/instructor'

export default function Media() {
  const [ref, controls] = useScrollAnimation()

  return (
    <section id="media" className="section-padding">
      <div className="section-container">
        <motion.div ref={ref} initial="hidden" animate={controls} variants={STAGGER}>
          <motion.p variants={FADE_UP} className="section-label mb-3">Media</motion.p>
          <motion.h2 variants={FADE_UP} className="text-h1 font-bold text-text mb-12">외부 활동</motion.h2>

          {/* YouTube */}
          <motion.div variants={FADE_UP} className="card mb-8 flex items-center gap-6">
            <div className="w-14 h-14 bg-red-500/10 rounded-2xl flex items-center justify-center shrink-0">
              <svg className="w-7 h-7 text-red-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
              </svg>
            </div>
            <div>
              <p className="text-text font-semibold">유튜브 채널</p>
              <p className="text-text-muted text-sm">AI·풀스택 개발 관련 콘텐츠</p>
            </div>
            <a
              href={INSTRUCTOR.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto btn-secondary text-sm py-2"
            >
              {INSTRUCTOR.youtube} 방문
            </a>
          </motion.div>

          {/* 협력 기관 로고 월 */}
          <motion.div variants={FADE_UP}>
            <p className="text-text-muted text-sm mb-6">협력 기관</p>
            <div className="flex flex-wrap gap-4">
              {INSTRUCTOR.partners.map((p) => (
                <div key={p} className="card py-3 px-6 hover:border-primary/40">
                  <span className="text-text-muted font-semibold">{p}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}