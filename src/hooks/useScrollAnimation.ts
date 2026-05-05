import { useEffect, useRef } from 'react'
import { useInView, useAnimation, type AnimationControls } from 'framer-motion'

export const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export const FADE_IN = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
}

export const STAGGER = {
  visible: { transition: { staggerChildren: 0.1 } },
}

export function useScrollAnimation(): [React.RefObject<HTMLDivElement>, AnimationControls] {
  const ref = useRef<HTMLDivElement>(null)
  const controls = useAnimation()
  const inView = useInView(ref, { once: true, margin: '-80px' })

  useEffect(() => {
    if (inView) controls.start('visible')
  }, [inView, controls])

  return [ref, controls]
}