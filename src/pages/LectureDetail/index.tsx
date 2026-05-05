import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { getLectureBySlug } from '@/data/lectures'
import { INSTRUCTOR } from '@/constants/instructor'

const FADE_UP = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut', delay },
  }),
}

/**
 * 강의 상세 페이지 — /lectures/:slug 라우트.
 * slug에 해당하는 강의 데이터를 찾아 상세 정보를 표시합니다.
 * 존재하지 않는 slug 접근 시 메인으로 리다이렉트합니다.
 */
export default function LectureDetail() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const lecture = getLectureBySlug(slug ?? '')

  /** 유사 강의 문의 — Contact 섹션으로 이동하며 해당 강의 템플릿 메시지 프리필 */
  function handleContactClick() {
    if (!lecture) return
    sessionStorage.setItem('contactPrefill', JSON.stringify({
      inquiry_type: lecture.isCorporate ? '기업출강' : '개인수강',
      message: `안녕하세요!\n"${lecture.title}" 강의와 유사한 커리큘럼으로 강의 요청드립니다.\n\n[요청 내용을 자유롭게 작성해주세요]`,
    }))
    navigate('/')
    // 메인 페이지 렌더 후 contact 섹션으로 스크롤
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  // 존재하지 않는 강의 → 메인으로
  if (!lecture || !lecture.detail) {
    navigate('/', { replace: true })
    return null
  }

  const { detail } = lecture

  return (
    <>
      <Helmet>
        <title>{lecture.title} — {INSTRUCTOR.name}</title>
        <meta name="description" content={lecture.description} />
      </Helmet>

      <div className="min-h-screen bg-background pt-20">
        {/* 뒤로가기 */}
        <div className="section-container pt-8 pb-4">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-text-muted hover:text-primary transition-colors text-sm group"
          >
            <svg
              className="w-4 h-4 transition-transform group-hover:-translate-x-1"
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            강의 목록으로
          </button>
        </div>

        {/* 히어로 — 이미지 + 기본 정보 */}
        <section className="section-container pb-12">
          <div className="grid lg:grid-cols-2 gap-10 items-start">

            {/* 이미지 갤러리 */}
            <motion.div
              variants={FADE_UP} initial="hidden" animate="visible" custom={0}
              className="space-y-3"
            >
              {/* 메인 이미지 */}
              <div className="rounded-2xl overflow-hidden aspect-video bg-surface border border-border">
                <img
                  src={detail.images[0]}
                  alt={`${lecture.title} 강의 현장`}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* 서브 이미지 (2장 이상일 때) */}
              {detail.images.length > 1 && (
                <div className="grid grid-cols-2 gap-3">
                  {detail.images.slice(1).map((img, i) => (
                    <div key={i} className="rounded-xl overflow-hidden aspect-video bg-surface border border-border">
                      <img
                        src={img}
                        alt={`${lecture.title} 강의 현장 ${i + 2}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* 강의 기본 정보 */}
            <div className="space-y-6">
              <motion.div variants={FADE_UP} initial="hidden" animate="visible" custom={0.1}>
                {/* 플랫폼 배지 */}
                <span className="badge mb-4 inline-block">{lecture.platform}</span>
                <h1 className="text-h1 font-bold text-text leading-tight mb-3">
                  {lecture.title}
                </h1>
                <p className="text-text-muted text-lg">{detail.subtitle}</p>
              </motion.div>

              {/* 메타 정보 */}
              <motion.div
                variants={FADE_UP} initial="hidden" animate="visible" custom={0.2}
                className="grid grid-cols-2 gap-4"
              >
                <MetaCard icon="📅" label="기간" value={lecture.period} />
                <MetaCard icon="👥" label="수강 대상" value={detail.target} />
                <MetaCard icon="⏱" label="총 시간" value={detail.duration} />
                {lecture.students && (
                  <MetaCard icon="🎓" label="수강생" value={lecture.students} />
                )}
              </motion.div>

              {/* 강의 설명 */}
              <motion.p
                variants={FADE_UP} initial="hidden" animate="visible" custom={0.3}
                className="text-text-muted leading-relaxed"
              >
                {lecture.description}
              </motion.p>
            </div>
          </div>
        </section>

        {/* 주요 내용 */}
        <section className="bg-surface/40 py-14">
          <div className="section-container">
            <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="section-label mb-2">Highlights</p>
              <h2 className="text-h2 font-bold text-text mb-8">주요 내용</h2>
              <ul className="space-y-3">
                {detail.highlights.map((item, i) => (
                  <motion.li
                    key={i}
                    variants={FADE_UP}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={i * 0.08}
                    className="flex items-start gap-3"
                  >
                    <span className="mt-1 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </span>
                    <span className="text-text-muted leading-relaxed">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* 기술 스택 */}
        <section className="py-14">
          <div className="section-container">
            <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="section-label mb-2">Tech Stack</p>
              <h2 className="text-h2 font-bold text-text mb-8">기술 스택</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {detail.techStack.map((group, i) => (
                  <motion.div
                    key={group.category}
                    variants={FADE_UP}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={i * 0.1}
                    className="card"
                  >
                    {/* 체크 아이콘 + 카테고리 */}
                    <div className="flex items-center gap-2 mb-4">
                      <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-text font-semibold">{group.category}</span>
                    </div>
                    <ul className="space-y-1.5">
                      {group.items.map((item) => (
                        <li key={item} className="text-text-muted text-sm flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA — 강의 문의 */}
        <section className="bg-surface/40 py-14">
          <div className="section-container text-center">
            <motion.div
              variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="max-w-xl mx-auto"
            >
              <h2 className="text-h2 font-bold text-text mb-3">유사 강의 문의</h2>
              <p className="text-text-muted mb-8">
                이와 유사한 커리큘럼의 기업 출강 또는 단체 강의를 원하신다면 문의해주세요.
              </p>
              <button onClick={handleContactClick} className="btn-primary inline-block">
                강의 문의하기
              </button>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  )
}

/** 강의 메타 정보 카드 컴포넌트 */
function MetaCard({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="bg-surface/60 rounded-xl p-4 border border-border">
      <div className="flex items-center gap-2 mb-1">
        <span>{icon}</span>
        <span className="text-text-muted text-xs font-medium uppercase tracking-wide">{label}</span>
      </div>
      <p className="text-text font-semibold text-sm">{value}</p>
    </div>
  )
}
