import { motion } from 'framer-motion'
import { INSTRUCTOR } from '@/constants/instructor'
import { useScrollAnimation, FADE_UP, STAGGER } from '@/hooks/useScrollAnimation'

export default function About() {
  const [ref, controls] = useScrollAnimation()

  return (
    <section id="about" className="section-padding bg-surface/30">
      <div className="section-container">
        <motion.div ref={ref} initial="hidden" animate={controls} variants={STAGGER}>
          {/* 섹션 레이블 */}
          <motion.p variants={FADE_UP} className="section-label mb-3">About</motion.p>
          <motion.h2 variants={FADE_UP} className="text-h1 font-bold text-text mb-12">강사 소개</motion.h2>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* 왼쪽: 철학 + 스토리 */}
            <div>
              <motion.blockquote
                variants={FADE_UP}
                className="border-l-4 border-primary pl-6 mb-8"
              >
                <p className="text-h3 font-semibold text-text leading-relaxed">
                  "{INSTRUCTOR.philosophy}"
                </p>
              </motion.blockquote>

              <motion.p variants={FADE_UP} className="text-text-muted leading-relaxed mb-6">
                패션디자인을 전공했지만 개발에 뛰어들어 7년간 React/Vue.js 기반 프론트엔드 개발자로 근무했습니다.
                비전공자 출신이기에 "어렵다"는 벽을 직접 경험했고, 그래서 누구보다 쉽게 가르치는 방법을 압니다.
              </motion.p>

              <motion.p variants={FADE_UP} className="text-text-muted leading-relaxed">
                2024년부터 AI/LLM 전문 강사로 전향하여 멀티캠퍼스, 오즈코딩스쿨, 갭스랩 등과 협력하며
                온라인 수강생 250,000명+을 배출했습니다.
              </motion.p>

              {/* 태그 */}
              <motion.div variants={FADE_UP} className="flex flex-wrap gap-2 mt-8">
                {INSTRUCTOR.tags.map((tag) => (
                  <span key={tag} className="badge">{tag}</span>
                ))}
              </motion.div>
            </div>

            {/* 오른쪽: 이력 */}
            <div className="space-y-4">
              <motion.div variants={FADE_UP} className="card">
                <p className="text-text-muted text-xs mb-1">학력</p>
                <p className="text-text font-medium">{INSTRUCTOR.education}</p>
              </motion.div>
              <motion.div variants={FADE_UP} className="card">
                <p className="text-text-muted text-xs mb-1">자격</p>
                <p className="text-text font-medium">{INSTRUCTOR.certificate}</p>
              </motion.div>
              {INSTRUCTOR.career.map((c) => (
                <motion.div key={c.period} variants={FADE_UP} className="card">
                  <p className="text-text-muted text-xs mb-1">{c.period}</p>
                  <p className="text-text font-semibold">{c.company}</p>
                  <p className="text-text-muted text-sm mt-1">{c.role}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}