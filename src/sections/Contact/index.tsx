import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { useScrollAnimation, FADE_UP, STAGGER } from '@/hooks/useScrollAnimation'
import { api } from '@/lib/api'
import { INSTRUCTOR } from '@/constants/instructor'

type FormData = {
  name: string
  email: string
  inquiry_type: '개인수강' | '기업출강' | '공동기획'
  message: string
  newsletter: boolean
}

const INQUIRY_TYPES = ['개인수강', '기업출강', '공동기획'] as const

export default function Contact() {
  const [ref, controls] = useScrollAnimation()
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const { register, handleSubmit, formState: { errors }, reset, watch, setValue } = useForm<FormData>({
    defaultValues: { inquiry_type: '개인수강' }
  })

  // 폼 입력 변경 시 성공/에러 메시지 초기화 — 새 문의 작성 시 이전 메시지 제거
  useEffect(() => {
    const { unsubscribe } = watch(() => {
      if (status === 'success' || status === 'error') setStatus('idle')
    })
    return unsubscribe
  }, [watch, status])

  // 강의 상세 페이지에서 "유사 강의 문의" 버튼으로 진입 시 메시지 프리필
  useEffect(() => {
    const raw = sessionStorage.getItem('contactPrefill')
    if (!raw) return
    try {
      const prefill = JSON.parse(raw) as { inquiry_type: FormData['inquiry_type']; message: string }
      setValue('inquiry_type', prefill.inquiry_type)
      setValue('message', prefill.message)
      sessionStorage.removeItem('contactPrefill')
    } catch { /* invalid JSON 무시 */ }
  }, [setValue])

  const onSubmit = async (data: FormData) => {
    setStatus('loading')
    try {
      await api.submitContact({
        name: data.name, email: data.email,
        inquiry_type: data.inquiry_type, message: data.message,
      })
      // 뉴스레터 구독 기능 준비 중 — 추후 활성화 예정
      // if (data.newsletter) await api.subscribe(data.email)
      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section-padding bg-surface/30">
      <div className="section-container">
        <motion.div ref={ref} initial="hidden" animate={controls} variants={STAGGER}>
          <motion.p variants={FADE_UP} className="section-label mb-3">Contact</motion.p>
          <motion.h2 variants={FADE_UP} className="text-h1 font-bold text-text mb-4">문의하기</motion.h2>
          <motion.p variants={FADE_UP} className="text-text-muted mb-12 max-w-lg">
            강의 수강 문의부터 기업 출강 제안까지, 무엇이든 편하게 남겨주세요.
            <span className="text-primary ml-2 font-medium">24시간 내 답변드립니다.</span>
          </motion.p>

          <div className="grid md:grid-cols-2 gap-12">
            {/* 폼 */}
            <motion.form variants={FADE_UP} onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* 문의 유형 */}
              <div>
                <label className="text-text-muted text-sm mb-2 block">문의 유형</label>
                <div className="flex gap-2 flex-wrap">
                  {INQUIRY_TYPES.map((type) => (
                    <label key={type} className="cursor-pointer">
                      <input type="radio" value={type} {...register('inquiry_type')} className="sr-only" />
                      <span className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                        watch('inquiry_type') === type
                          ? 'bg-primary text-background border-primary'
                          : 'border-border text-text-muted hover:border-border-hover'
                      }`}>
                        {type}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-text-muted text-sm mb-2 block">이름 *</label>
                  <input
                    {...register('name', { required: '이름을 입력해주세요' })}
                    className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text placeholder:text-text-subtle focus:outline-none focus:border-primary transition-colors"
                    placeholder="홍길동"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="text-text-muted text-sm mb-2 block">이메일 *</label>
                  <input
                    type="email"
                    {...register('email', { required: '이메일을 입력해주세요' })}
                    className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text placeholder:text-text-subtle focus:outline-none focus:border-primary transition-colors"
                    placeholder="hello@example.com"
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                </div>
              </div>

              <div>
                <label className="text-text-muted text-sm mb-2 block">메시지 *</label>
                <textarea
                  {...register('message', { required: '메시지를 입력해주세요' })}
                  rows={5}
                  className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text placeholder:text-text-subtle focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="문의하실 내용을 자유롭게 작성해주세요."
                />
                {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
              </div>

              <label className="flex items-center gap-3 cursor-not-allowed opacity-50">
                <input type="checkbox" {...register('newsletter')} disabled className="w-4 h-4 accent-primary" />
                <span className="text-text-muted text-sm">
                  AI·개발 강의 소식 뉴스레터 구독
                  <span className="ml-2 text-xs text-primary/70 font-medium">(준비 중)</span>
                </span>
              </label>

              <button type="submit" disabled={status === 'loading'} className="btn-primary w-full py-3.5 disabled:opacity-60">
                {status === 'loading' ? '전송 중...' : '문의 보내기'}
              </button>

              {status === 'success' && (
                <p className="text-secondary text-sm text-center">문의가 접수되었습니다. 24시간 내 답변드리겠습니다!</p>
              )}
              {status === 'error' && (
                <p className="text-red-400 text-sm text-center">오류가 발생했습니다. 이메일로 직접 문의해주세요.</p>
              )}
            </motion.form>

            {/* 연락처 정보 */}
            <motion.div variants={FADE_UP} className="space-y-6">
              <div className="card">
                <p className="text-text-muted text-sm mb-2">이메일</p>
                <a href={`mailto:${INSTRUCTOR.email}`} className="text-text font-semibold hover:text-primary transition-colors">
                  {INSTRUCTOR.email}
                </a>
              </div>
              <div className="card">
                <p className="text-text-muted text-sm mb-2">유튜브</p>
                <a href={INSTRUCTOR.youtubeUrl} target="_blank" rel="noopener noreferrer"
                  className="text-text font-semibold hover:text-primary transition-colors">
                  YouTube {INSTRUCTOR.youtube}
                </a>
              </div>
              <div className="card border-primary/20">
                <p className="text-primary font-semibold mb-2">기업 출강 문의</p>
                <p className="text-text-muted text-sm leading-relaxed">
                  삼성전자, 멀티캠퍼스, 오즈코딩스쿨 등 다수 기관과 협력한 경험을 바탕으로 맞춤형 기업 교육 프로그램을 제안드립니다.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}