import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

/**
 * 스크롤 처리 컴포넌트.
 * - 새 페이지(PUSH) → 최상단
 * - 서브페이지 → 메인 복귀(POP) → #lectures 섹션으로 이동
 */
export default function ScrollRestorer() {
  const { pathname, key } = useLocation()
  const navigationType = useNavigationType()
  const prevPathname = useRef(pathname)

  useEffect(() => {
    const wasSubPage = prevPathname.current !== '/'
    const isMain = pathname === '/'

    if (wasSubPage && isMain) {
      // 서브페이지 → 메인 복귀: 강의 포트폴리오 섹션으로
      const el = document.getElementById('lectures')
      if (el) el.scrollIntoView({ behavior: 'instant' })
    } else if (navigationType === 'PUSH') {
      window.scrollTo(0, 0)
    }

    prevPathname.current = pathname
  }, [key]) // eslint-disable-line react-hooks/exhaustive-deps

  return null
}
