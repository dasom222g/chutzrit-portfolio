import { Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingCTA from '@/components/animations/FloatingCTA'

// 메인 페이지 섹션
import Hero from '@/sections/Hero'
import About from '@/sections/About'
import Expertise from '@/sections/Expertise'
import Achievements from '@/sections/Achievements'
import Lectures from '@/sections/Lectures'
import Testimonials from '@/sections/Testimonials'
import Media from '@/sections/Media'
import Contact from '@/sections/Contact'

// 강의 상세 페이지
import LectureDetail from '@/pages/LectureDetail'

/** 메인 포트폴리오 원페이지 */
function MainPage() {
  return (
    <main>
      <Hero />
      <About />
      <Expertise />
      <Achievements />
      <Lectures />
      <Testimonials />
      <Media />
      <Contact />
    </main>
  )
}

/** 앱 루트 — 라우팅 분기 처리 */
export default function App() {
  return (
    <HelmetProvider>
      <Header />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/lectures/:slug" element={<LectureDetail />} />
      </Routes>
      <Footer />
      <FloatingCTA />
    </HelmetProvider>
  )
}
