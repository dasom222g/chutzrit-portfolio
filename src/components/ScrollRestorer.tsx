import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

/**
 * 페이지 이동 시 스크롤 위치를 제어하는 컴포넌트.
 * - 새 페이지로 이동(PUSH) → 최상단으로 스크롤
 * - 뒤로/앞으로(POP) → 브라우저가 저장한 위치로 자동 복원
 */
export default function ScrollRestorer() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()
  const prevPathname = useRef(pathname)

  useEffect(() => {
    // POP(뒤로/앞으로)은 브라우저 자체 스크롤 복원에 맡김
    if (navigationType === 'PUSH' && pathname !== prevPathname.current) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
    prevPathname.current = pathname
  }, [pathname, navigationType])

  return null
}
