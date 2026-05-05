import { motion } from 'framer-motion'
import { INSTRUCTOR } from '@/constants/instructor'

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut', delay } }),
}

/**
 * Hero 섹션 — 포트폴리오 첫 인상.
 * 강사 철학 헤드라인, 수강생 수치 배지, B2C/B2B CTA 버튼을 포함합니다.
 */
export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* 배경 그라디언트 */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-surface pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-secondary/5 blur-3xl pointer-events-none" />

      <div className="section-container relative z-10 pt-24 pb-16">
        <div className="max-w-4xl">
          {/* 배지 */}
          <motion.div variants={FADE_UP} initial="hidden" animate="visible" custom={0.1}>
            <span className="badge inline-flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
              온라인 수강생 {INSTRUCTOR.stats.onlineStudents}명+ 달성
            </span>
          </motion.div>

          {/* 헤드라인 */}
          <motion.h1
            variants={FADE_UP} initial="hidden" animate="visible" custom={0.2}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text mb-6 leading-snug lg:leading-[1.1]"
          >
            남들이 어려워하는 기술로,<br />
            <span className="gradient-text">대중이 원하는 결과물</span>을<br />
            가장 쉽게 전달하는
          </motion.h1>

          {/* 서브카피 */}
          <motion.p
            variants={FADE_UP} initial="hidden" animate="visible" custom={0.35}
            className="text-lg text-text-muted leading-relaxed mb-10 max-w-xl"
          >
            8년 실무 개발 경험을 바탕으로 AI 에이전트부터 풀스택 웹까지 —<br />
            현장에서 바로 써먹는 교육을 만듭니다.
          </motion.p>

          {/* CTA */}
          <motion.div
            variants={FADE_UP} initial="hidden" animate="visible" custom={0.45}
            className="flex flex-wrap gap-3"
          >
            <a href="#lectures" className="btn-primary">강의 살펴보기</a>
            <a href="#contact" className="btn-secondary">기업 출강 문의</a>
          </motion.div>

          {/* 통계 */}
          <motion.div
            variants={FADE_UP} initial="hidden" animate="visible" custom={0.55}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-16 pt-10 border-t border-border"
          >
            {[
              { value: `${INSTRUCTOR.stats.onlineStudents}명+`, label: '온라인 수강생' },
              { value: `${INSTRUCTOR.stats.offlineStudents}명+`, label: '오프라인 수강생' },
              { value: `${INSTRUCTOR.stats.onlineHours}시간+`, label: '누적 온라인 강의' },
              { value: `${INSTRUCTOR.stats.offlineHours}시간+`, label: '누적 오프라인 강의' },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-h2 font-bold gradient-text">{s.value}</p>
                <p className="text-text-muted text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
