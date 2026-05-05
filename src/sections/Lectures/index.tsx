import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useScrollAnimation, FADE_UP, STAGGER } from '@/hooks/useScrollAnimation'
import { LECTURES, type LectureData } from '@/data/lectures'

/** 플랫폼별 배지 색상 */
const PLATFORM_COLOR: Record<string, string> = {
  'Udemy':       'text-orange-400 bg-orange-400/10 border-orange-400/20',
  '멀티캠퍼스':   'text-blue-400 bg-blue-400/10 border-blue-400/20',
  '오즈코딩스쿨': 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  '콥스랩':      'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  '한국취업센터': 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  '자체 운영':   'text-primary bg-primary/10 border-primary/20',
  '기업 출강':   'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
}

/**
 * 강의 목록 섹션.
 * 외부 링크 강의는 새 탭으로, 내부 서브페이지 강의는 상세 페이지로 이동합니다.
 * 모든 카드는 [배지(고정폭)] [강의명] [기간] [아이콘] 으로 정렬이 일치합니다.
 */
export default function Lectures() {
  const [ref, controls] = useScrollAnimation()

  return (
    <section id="lectures" className="section-padding">
      <div className="section-container">
        <motion.div ref={ref} initial="hidden" animate={controls} variants={STAGGER}>
          <motion.p variants={FADE_UP} className="section-label mb-3">Lectures</motion.p>
          <motion.h2 variants={FADE_UP} className="text-h1 font-bold text-text mb-3">
            강의 포트폴리오
          </motion.h2>
          <motion.p variants={FADE_UP} className="text-text-muted mb-10 max-w-lg">
            온라인 강의부터 기업 출강까지, 다양한 플랫폼에서 진행한 강의 이력입니다.
          </motion.p>

          <motion.div variants={STAGGER} className="space-y-3">
            {LECTURES.map((lecture, i) => (
              <motion.div key={lecture.id} variants={FADE_UP} custom={i * 0.05}>
                <LectureCard lecture={lecture} />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/**
 * 강의 카드 컴포넌트.
 * - 배지: w-28 고정폭으로 모든 강의의 제목 시작점을 동일하게 맞춤
 * - 기업 출강(isCorporate)은 업체명 대신 "기업 출강" 배지 표시
 * - hours/students는 카드에서 제거, 상세 페이지에서만 표시
 */
function LectureCard({ lecture }: { lecture: LectureData }) {
  const navigate = useNavigate()
  const isExternal = lecture.link.type === 'external'

  // 기업강의는 업체명 대신 "기업 출강" 표시
  const badgeLabel = lecture.isCorporate ? '기업 출강' : lecture.platform
  const platformColor = PLATFORM_COLOR[badgeLabel] ?? 'text-text-muted bg-surface border-border'

  function handleClick() {
    if (lecture.link.type === 'external') {
      window.open(lecture.link.url, '_blank', 'noopener,noreferrer')
    } else {
      navigate(`/lectures/${lecture.link.slug}`)
    }
  }

  return (
    <motion.button
      onClick={handleClick}
      whileHover={{ x: 4 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className="w-full text-left group relative"
    >
      {/* 호버 시 좌측 glow border */}
      <div className="absolute left-0 top-0 bottom-0 w-0.5 rounded-full bg-primary scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center" />

      <div className="
        flex items-center gap-4 px-5 py-4 rounded-xl border border-border
        bg-surface/30 backdrop-blur-sm
        group-hover:bg-surface/80 group-hover:border-primary/30 group-hover:shadow-lg group-hover:shadow-primary/5
        transition-all duration-300
      ">
        {/* 순번 */}
        <span className="text-text-muted/40 text-sm font-mono w-5 shrink-0 text-right group-hover:text-primary/60 transition-colors">
          {String(lecture.order).padStart(2, '0')}
        </span>

        {/* 플랫폼 배지 — w-28 고정폭으로 모든 강의 제목 시작위치 동일 */}
        <span className={`
          shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full border
          w-28 text-center truncate
          ${platformColor}
          hidden sm:block
        `}>
          {badgeLabel}
        </span>

        {/* 강의명 + 기간 */}
        <div className="flex-1 min-w-0">
          <p className="text-text font-semibold truncate group-hover:text-primary transition-colors">
            {lecture.title}
          </p>
          <p className="text-text-muted text-sm mt-0.5">{lecture.period}</p>
        </div>

        {/* 외부/내부 구분 아이콘 */}
        <div className="w-7 h-7 rounded-full border border-border flex items-center justify-center shrink-0
          group-hover:border-primary group-hover:bg-primary/10 transition-all duration-300">
          {isExternal ? (
            <svg className="w-3.5 h-3.5 text-text-muted group-hover:text-primary transition-colors"
              fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          ) : (
            <svg className="w-3.5 h-3.5 text-text-muted group-hover:text-primary transition-colors
              group-hover:translate-x-0.5 transition-transform"
              fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          )}
        </div>
      </div>
    </motion.button>
  )
}
