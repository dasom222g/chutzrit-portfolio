/**
 * 강의 데이터 — 외부 링크 / 내부 서브페이지 분기 기준 포함.
 * 실제 Notion CMS 연동 전까지 이 파일에서 상세 콘텐츠를 관리합니다.
 */

export type LectureLink =
  | { type: 'external'; url: string }
  | { type: 'internal'; slug: string }

export interface LectureDetail {
  subtitle: string
  target: string
  duration: string
  highlights: string[]
  techStack: { category: string; items: string[] }[]
  /** 강의 현장 이미지 경로 배열. 임시 이미지 사용 중 — 추후 실제 이미지로 교체 필요 */
  images: string[]
}

export interface LectureData {
  id: string
  title: string
  platform: string
  /** true이면 카드에서 업체명 대신 "기업 출강"으로 표시 */
  isCorporate?: boolean
  period: string
  students?: string
  hours?: string
  description: string
  order: number
  link: LectureLink
  detail?: LectureDetail
}

// 임시 플레이스홀더 이미지 — 실제 이미지로 교체 필요
const PLACEHOLDER = {
  wide: 'https://placehold.co/1200x600/1e293b/94a3b8?text=강의+현장+이미지',
  square: 'https://placehold.co/600x600/1e293b/94a3b8?text=강의+현장+이미지',
  /** 삼성전자 RAG 출강 강의실 사진 (임시) */
  samsung1: 'https://placehold.co/1200x900/0f172a/94a3b8?text=삼성전자+RAG+출강',
  samsung2: 'https://placehold.co/1200x900/0f172a/94a3b8?text=삼성전자+RAG+출강+2',
  /** React 완성반 소규모 강의 사진 (임시) */
  react: 'https://placehold.co/1200x900/1e293b/94a3b8?text=React+집중+완성반',
}

export const LECTURES: LectureData[] = [
  // ─── 외부 링크 강의 (현재 수강 신청 가능) ───────────────────────────────

  {
    id: '1',
    title: 'ChatGPT API로 웹서비스 개발하기',
    platform: 'Udemy',
    period: '2024.05~현재',
    students: '243명+',
    hours: '447시간+',
    description: 'Express, React, OpenAI API를 활용한 풀스택 AI 웹서비스 구축 실습. Udemy 우수 강사 선정.',
    order: 1,
    link: {
      type: 'external',
      url: 'https://www.udemy.com/course/chatgpt-date/?referralCode=0A415B76861E8E861EE1&couponCode=FS260504G1',
    },
  },
  {
    id: '2',
    title: '프론트엔드부터 만드는 AI 챗봇 with ChatGPT API',
    platform: '멀티캠퍼스',
    period: '2024.11~현재 (분기별 진행)',
    description: '재직자 대상. React와 OpenAI API를 활용해 AI 챗봇을 처음부터 구축하는 실습 강의.',
    order: 2,
    link: {
      type: 'external',
      url: 'https://m.multicampus.com/course/crsDetail?corsCd=FA0180',
    },
  },
  {
    id: '3',
    title: 'Node.js와 MongoDB로 배우는 풀스택 자바스크립트 프로젝트',
    platform: '멀티캠퍼스',
    period: '2025.07~현재 (기수별 진행)',
    description: 'Node.js, Express, MongoDB, React 기반 풀스택 개발 교육. 백엔드부터 프론트엔드까지 아우르는 과정.',
    order: 3,
    link: {
      type: 'external',
      url: 'https://m.multicampus.com/course/crsDetail?corsCd=FA019C',
    },
  },
  {
    id: '4',
    title: '개발 생산성 향상을 위한 바이브코딩 프롬프트 패턴',
    platform: '멀티캠퍼스',
    period: '2025.12',
    description: 'Cursor AI 코딩 도구로 개발 생산성을 극대화하는 바이브코딩 실습.',
    order: 4,
    link: {
      type: 'external',
      url: 'https://m.multicampus.com/course/crsDetail?corsCd=FA01GR',
    },
  },

  // ─── 내부 서브페이지 강의 ─────────────────────────────────────────────

  {
    id: '5',
    title: '삼성전자 맞춤형 RAG 기초/심화',
    platform: '콥스랩',
    isCorporate: true,
    period: '2026.04',
    description: 'Naive RAG부터 Agentic RAG까지 단계별 구현. LangGraph 기반 자가 검증 루프 설계 및 삼성전자 제품 카탈로그 데이터 활용 실전 프로젝트.',
    order: 5,
    link: { type: 'internal', slug: 'samsung-rag' },
    detail: {
      subtitle: '삼성전자 임직원 대상 AI RAG 기업 특강',
      target: '삼성전자 임직원 (데이터/AI 실무자)',
      duration: '2일 집중 과정',
      highlights: [
        'Naive RAG → Advanced RAG → Agentic RAG 단계별 구현 실습',
        'LangGraph 기반 자가 검증 루프(Self-RAG) 설계',
        '삼성전자 제품 카탈로그 실데이터 활용 End-to-End 프로젝트',
        'Hallucination 감지 및 Answer Grounding 기법',
        '기업 환경에 맞는 RAG 시스템 아키텍처 설계',
      ],
      techStack: [
        { category: 'AI / LLM', items: ['LangChain', 'LangGraph', 'OpenAI API', 'FAISS', 'ChromaDB'] },
        { category: 'Language', items: ['Python'] },
        { category: 'Infrastructure', items: ['Vector DB', 'Embedding Model'] },
      ],
      images: [PLACEHOLDER.samsung1, PLACEHOLDER.samsung2],
    },
  },
  {
    id: '6',
    title: 'AI 헬스케어 초격차 캠프',
    platform: '오즈코딩스쿨',
    period: '2025.11~2026.01 (기수별 진행)',
    description: 'Python, Pandas로 헬스케어 데이터 전처리 및 분석. AI 모델링을 위한 수치·통계 시각화 실습.',
    order: 6,
    link: { type: 'internal', slug: 'oz-healthcare' },
    detail: {
      subtitle: '헬스케어 데이터 분석 및 AI 모델링 집중 과정',
      target: '데이터 분석 입문자 ~ 주니어 개발자',
      duration: '약 8주 과정',
      highlights: [
        'Python 기초부터 데이터 분석 라이브러리 활용까지',
        'Pandas를 활용한 헬스케어 데이터 전처리 및 정제',
        '수치 통계 기반 데이터 시각화 (Matplotlib, Seaborn)',
        'AI 모델링을 위한 피처 엔지니어링 실습',
        '실제 헬스케어 데이터셋 기반 End-to-End 프로젝트',
      ],
      techStack: [
        { category: 'Language', items: ['Python'] },
        { category: 'Data Analysis', items: ['Pandas', 'NumPy', 'Scikit-learn'] },
        { category: 'Visualization', items: ['Matplotlib', 'Seaborn'] },
      ],
      images: [PLACEHOLDER.wide],
    },
  },
  {
    id: '7',
    title: '초격차 캠프 — Python/FastAPI + AI 파이프라인',
    platform: '오즈코딩스쿨',
    period: '2025.07~2025.11 (기수별 진행)',
    description: 'Python 기초부터 FastAPI 기반 AI 서버 설계·구현. GitHub 데이터 크롤링을 활용한 AI 데이터 파이프라인 구축.',
    order: 7,
    link: { type: 'internal', slug: 'oz-python-fastapi' },
    detail: {
      subtitle: 'Python 백엔드 & AI 파이프라인 집중 과정',
      target: '백엔드 개발 입문자 ~ 주니어 개발자',
      duration: '약 5개월 과정',
      highlights: [
        'Python 기초 문법부터 객체지향 프로그래밍까지',
        'FastAPI 기반 RESTful API 서버 설계 및 구현',
        'GitHub API를 활용한 데이터 크롤링 파이프라인 구축',
        'AI 모델 연동 및 데이터 파이프라인 자동화',
        '실무형 프로젝트 기반 포트폴리오 구성',
      ],
      techStack: [
        { category: 'Language', items: ['Python'] },
        { category: 'Framework', items: ['FastAPI', 'Uvicorn'] },
        { category: 'Data', items: ['Pandas', 'GitHub API', 'SQLAlchemy'] },
        { category: 'Infra', items: ['Docker', 'PostgreSQL'] },
      ],
      images: [PLACEHOLDER.wide],
    },
  },
  {
    id: '8',
    title: '라이프해킹스쿨 개발 부트캠프 3기',
    platform: '오즈코딩스쿨',
    period: '2024.08~2024.10',
    hours: '116H',
    description: 'HTML, CSS, JavaScript, React, Firebase를 활용한 MVP 웹서비스 개발 부트캠프.',
    order: 8,
    link: { type: 'internal', slug: 'lifehacking-bootcamp' },
    detail: {
      subtitle: '풀스택 MVP 웹서비스 개발 부트캠프',
      target: '비전공자 포함 개발 입문자',
      duration: '약 3개월 / 총 116시간',
      highlights: [
        'HTML, CSS 기초부터 반응형 웹 구현까지',
        'JavaScript 핵심 개념 및 ES6+ 문법 실습',
        'React 컴포넌트 기반 SPA 개발',
        'Firebase를 활용한 백엔드 없는 풀스택 구현',
        '팀 프로젝트 기반 MVP 서비스 기획 및 개발',
      ],
      techStack: [
        { category: 'Language', items: ['JavaScript'] },
        { category: 'Frontend', items: ['HTML', 'CSS', 'React'] },
        { category: 'Backend', items: ['Firebase (Firestore, Auth)'] },
      ],
      images: [PLACEHOLDER.wide],
    },
  },
  {
    id: '9',
    title: '미래내일일경험 인턴형 IT 직무 강의',
    platform: '한국취업센터',
    period: '2024.06',
    hours: '16H',
    description: '대학생 및 취업 준비생 대상. React, Tailwind CSS를 활용한 실무 중심 프론트엔드 개발 교육.',
    order: 9,
    link: { type: 'internal', slug: 'miraenail-it' },
    detail: {
      subtitle: '취업 준비생 대상 실무형 프론트엔드 교육',
      target: '대학생 및 취업 준비생',
      duration: '총 16시간 (3일 집중)',
      highlights: [
        'React 컴포넌트 기반 UI 개발 실습',
        'Tailwind CSS를 활용한 실무형 화면 구현',
        '팀 프로젝트 협업 및 코드 리뷰 경험',
        '실무에서 쓰는 Git 워크플로우 실습',
        '현업 개발자로서의 커리어 로드맵 특강',
      ],
      techStack: [
        { category: 'Language', items: ['JavaScript', 'TypeScript'] },
        { category: 'Frontend', items: ['React', 'Tailwind CSS'] },
        { category: 'Tools', items: ['Git', 'GitHub', 'VS Code'] },
      ],
      images: [PLACEHOLDER.wide],
    },
  },
  {
    id: '10',
    title: 'React 집중 완성반',
    platform: '자체 운영',
    period: '2023.06',
    hours: '약 40H',
    description: 'JavaScript 기초부터 React 실전까지 4주 완성 과정.',
    order: 10,
    link: { type: 'internal', slug: 'react-intensive' },
    detail: {
      subtitle: 'JavaScript → React 4주 집중 완성 과정',
      target: '개발 입문자 ~ JavaScript 기초 학습자',
      duration: '4주 / 약 40시간',
      highlights: [
        'JavaScript 핵심 개념 집중 복습 (클로저, 비동기, 프로토타입)',
        'React 컴포넌트 설계 원칙 및 상태 관리',
        'React Hooks 완전 정복 (useState, useEffect, useCallback 등)',
        '실전 프로젝트 기반 포트폴리오 구성',
        '1:1 코드 리뷰 및 피드백 중심 소규모 강의',
      ],
      techStack: [
        { category: 'Language', items: ['JavaScript', 'TypeScript'] },
        { category: 'Frontend', items: ['React', 'CSS Modules'] },
        { category: 'Tools', items: ['Vite', 'Git'] },
      ],
      images: [PLACEHOLDER.react],
    },
  },
]

/** slug로 강의 데이터를 찾아 반환합니다. */
export function getLectureBySlug(slug: string): LectureData | undefined {
  return LECTURES.find(
    (l) => l.link.type === 'internal' && l.link.slug === slug
  )
}
