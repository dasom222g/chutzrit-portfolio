import { motion } from 'framer-motion'
import { useScrollAnimation, FADE_UP, STAGGER } from '@/hooks/useScrollAnimation'
import { useCountUp } from '@/hooks/useCountUp'
import { INSTRUCTOR } from '@/constants/instructor'

const STATS = [
  { value: 250000, suffix: '명+', label: '온라인 수강생', desc: 'Udemy 등 글로벌 플랫폼' },
  { value: 400, suffix: '명+', label: '오프라인 수강생', desc: '멀티캠퍼스, 오즈코딩스쿨 등' },
  { value: 15000, suffix: '시간+', label: '누적 온라인 강의', desc: '15,000시간 이상의 강의 콘텐츠' },
  { value: 630, suffix: '시간+', label: '누적 오프라인 강의', desc: '직접 현장 강의 시간' },
]

function StatCard({ value, suffix, label, desc }: typeof STATS[0]) {
  const { count, ref } = useCountUp(value)
  const display = value >= 1000 ? count.toLocaleString() : count

  return (
    <div className="card text-center group">
      <span ref={ref} className="text-display-sm font-extrabold gradient-text">
        {display}{suffix}
      </span>
      <p className="text-text font-semibold mt-2">{label}</p>
      <p className="text-text-muted text-sm mt-1">{desc}</p>
    </div>
  )
}

export default function Achievements() {
  const [ref, controls] = useScrollAnimation()

  return (
    <section id="achievements" className="section-padding bg-surface/30">
      <div className="section-container">
        <motion.div ref={ref} initial="hidden" animate={controls} variants={STAGGER}>
          <motion.p variants={FADE_UP} className="section-label mb-3">Achievements</motion.p>
          <motion.h2 variants={FADE_UP} className="text-h1 font-bold text-text mb-4">숫자로 말하는 경력</motion.h2>
          <motion.p variants={FADE_UP} className="text-text-muted mb-12 max-w-lg">
            {INSTRUCTOR.name} 강사의 실제 강의 이력과 수강생 규모입니다.
          </motion.p>

          <motion.div variants={FADE_UP} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((s) => <StatCard key={s.label} {...s} />)}
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}