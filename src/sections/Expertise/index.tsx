import { motion } from 'framer-motion'
import { useScrollAnimation, FADE_UP, STAGGER } from '@/hooks/useScrollAnimation'

const B2C = [
  { title: 'AI 에이전트 & LLM', target: '중급~고급', desc: 'LangGraph 기반 AI 에이전트, RAG 구축, 삼성전자 등 기업 특강', icon: '🤖' },
  { title: '풀스택 웹 개발', target: '입문~중급', desc: 'React + FastAPI, Node.js + MongoDB 기반 실무 서비스 개발', icon: '⚡' },
  { title: 'AI 챗봇 개발', target: '입문~중급', desc: 'ChatGPT API 기반 웹서비스 개발, Udemy 부수강사 선정 강의', icon: '💬' },
  { title: '바이브코딩', target: '전 레벨', desc: 'Cursor AI 활용 개발 생산성 극대화, 프롬프트 패턴 실습', icon: '🎯' },
]

const B2B = [
  { title: '기업 AI 전환 특강', type: '출강', desc: '삼성전자 RAG 기초/심화 등 맞춤형 기업 교육' },
  { title: '임직원 AI 활용 교육', type: '워크숍', desc: '풀스택 AI 에이전트 설계, LLM 실무 적용' },
  { title: '부트캠프 강의', type: '장기 과정', desc: '멀티캠퍼스, 오즈코딩스쿨 협력 장기 과정' },
]

export default function Expertise() {
  const [ref, controls] = useScrollAnimation()

  return (
    <section id="expertise" className="section-padding">
      <div className="section-container">
        <motion.div ref={ref} initial="hidden" animate={controls} variants={STAGGER}>
          <motion.p variants={FADE_UP} className="section-label mb-3">Expertise</motion.p>
          <motion.h2 variants={FADE_UP} className="text-h1 font-bold text-text mb-4">강의 영역</motion.h2>
          <motion.p variants={FADE_UP} className="text-text-muted mb-12 max-w-lg">
            개인 수강생부터 기업 임직원까지, 목적에 맞는 커리큘럼을 제공합니다.
          </motion.p>

          {/* B2C */}
          <motion.h3 variants={FADE_UP} className="text-text-muted text-sm font-semibold uppercase tracking-widest mb-6">
            개인 수강
          </motion.h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {B2C.map((item) => (
              <motion.div key={item.title} variants={FADE_UP} className="card group cursor-default">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h4 className="text-text font-semibold mb-1">{item.title}</h4>
                <span className="badge text-xs mb-3 inline-block">{item.target}</span>
                <p className="text-text-muted text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* B2B */}
          <motion.h3 variants={FADE_UP} className="text-text-muted text-sm font-semibold uppercase tracking-widest mb-6">
            기업 교육
          </motion.h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {B2B.map((item) => (
              <motion.div key={item.title} variants={FADE_UP} className="card border-primary/20">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-text font-semibold">{item.title}</h4>
                  <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full">{item.type}</span>
                </div>
                <p className="text-text-muted text-sm leading-relaxed">{item.desc}</p>
                <a href="#contact" className="mt-4 text-primary text-sm font-medium hover:underline inline-block">
                  출강 문의 →
                </a>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}