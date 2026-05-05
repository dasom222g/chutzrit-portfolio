# Claude Workspace — 후츠릿 강사 포트폴리오

Claude Code 서브에이전트 파이프라인으로 개발하는 **LLM & AI 개발 강사 포트폴리오 웹사이트** 프로젝트입니다.

---

## 프로젝트 개요

| 항목 | 내용 |
|---|---|
| 강사 | 후츠릿 (LLM & AI 개발 강사, 8년차 실무 개발자 출신) |
| 목적 | B2C 수강생 모집 + B2B 기업 출강 문의 유치 |
| 온라인 수강생 | 250,000명+ |
| 연락처 | chutzrit@gmail.com / YouTube @chutzrit |

## 기술 스택

| 구분 | 도구 |
|---|---|
| 프론트엔드 | React 18 + Vite + TypeScript + Tailwind CSS + Framer Motion |
| 백엔드 | Python FastAPI + Uvicorn |
| 데이터베이스 | Supabase (문의폼, 뉴스레터 구독자) |
| CMS | Notion API (강의목록, 블로그, 후기) |
| 배포 | Vercel (FE) + Railway (BE) |
| 애널리틱스 | Google Analytics 4 + Hotjar |

---

## 디렉토리 구조

```
first-claude/
├── README.md
├── src/                        # React 프론트엔드
│   ├── sections/               # Hero, About, Expertise, Achievements,
│   │   │                       # Lectures, Testimonials, Media, Contact
│   ├── components/             # 재사용 컴포넌트 (ui/, layout/, animations/)
│   ├── hooks/                  # useScrollAnimation, useCountUp, useAnalytics
│   ├── lib/                    # api.ts, notion.ts
│   ├── types/                  # TypeScript 인터페이스
│   └── constants/              # 강사 정보 상수
├── api/                        # FastAPI 백엔드
│   ├── main.py
│   ├── routers/                # contact, subscribe, content
│   ├── services/               # email, notion, supabase
│   ├── models/                 # Pydantic 스키마
│   └── core/                   # config, cache
├── supabase/
│   └── migrations/             # SQL 마이그레이션 파일
├── docs/
│   ├── agent-handoffs/         # 에이전트 간 핸드오프 파일
│   │   ├── design-system.md    # ui-designer 아웃풋
│   │   ├── notion-schema.md    # notion-cms-builder 아웃풋
│   │   ├── api-spec.yaml       # backend-architect 아웃풋
│   │   ├── db-schema.md        # db-integration 아웃풋
│   │   ├── component-tree.md   # frontend-architect 아웃풋
│   │   └── content-checklist.md # content-validator 아웃풋
│   ├── notion-cms-guide.md     # 강사용 Notion 운영 가이드
│   └── qa-report.md            # QA 검토 결과
├── plans/
│   └── 2026-05-05-instructor-portfolio.md  # 기획서
└── .claude/
    ├── agents/                 # 서브에이전트 정의 (10개)
    └── agent-memory/           # 에이전트 영구 메모리
```

---

## 서브에이전트 파이프라인

```
[Phase 0 — 병렬]
  ui-designer          → docs/agent-handoffs/design-system.md
  notion-cms-builder   → docs/agent-handoffs/notion-schema.md
  backend-architect    → docs/agent-handoffs/api-spec.yaml (초안)

[Phase 1 — 병렬]
  frontend-architect   → src/ 전체 스캐폴드
  backend-architect    → api/ 전체 구현
  db-integration       → supabase/migrations/

[Phase 2 — 병렬]
  animation-designer   → 스크롤 애니메이션, 카운터, 캐러셀
  analytics-integrator → GA4, Hotjar, SEO 메타태그

[Phase 2.5 — 직렬]
  content-validator    → docs/agent-handoffs/content-checklist.md

[Phase 3]
  qa-reviewer          → docs/qa-report.md
  devops-deployer      → 사용자 최종 승인 후 실행
```

---

## 로컬 실행 방법

> **패키지 매니저**: 프론트엔드는 **yarn** 사용. npm 명령어 사용 금지.

### 프론트엔드

```bash
yarn install
cp .env.template .env.local   # 환경변수 설정
yarn dev                     # http://localhost:5173
```

### 백엔드

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r api/requirements.txt
cp .env.template .env         # 환경변수 설정
uvicorn api.main:app --reload --port 8000
```

---

## 환경변수 관리

> **중요**: API 키 등 민감 정보는 아래 파일에서만 관리합니다. 코드에 직접 입력하지 마세요.

### 관리 파일 목록

| 파일 | 용도 | git 추적 |
|---|---|---|
| `.env` | 백엔드(FastAPI) 환경변수 | ❌ `.gitignore` 처리됨 |
| `.env.local` | 프론트엔드(Vite) 환경변수 | ❌ `.gitignore` 처리됨 |
| `.env.template` | 루트 — 필요한 키 목록 (값 없음, 템플릿용) | ✅ git 추적 |
| `api/.env.template` | 백엔드 — 필요한 키 목록 (값 없음, 템플릿용) | ✅ git 추적 |

### 프론트엔드 환경변수 (`.env.local`)

```env
VITE_API_URL=http://localhost:8000     # 백엔드 API 주소
VITE_GA4_MEASUREMENT_ID=               # Google Analytics 4 측정 ID
VITE_HOTJAR_ID=                        # Hotjar Site ID
VITE_SUPABASE_URL=                     # Supabase 프로젝트 URL
VITE_SUPABASE_ANON_KEY=               # Supabase anon (public) key — INSERT 전용
```

### 백엔드 환경변수 (`.env`)

```env
# Notion CMS
NOTION_API_KEY=                        # Notion Integration Token
NOTION_LECTURES_DB_ID=                 # 강의목록 데이터베이스 ID
NOTION_BLOG_DB_ID=                     # 블로그 데이터베이스 ID
NOTION_TESTIMONIALS_DB_ID=             # 후기 데이터베이스 ID

# Supabase (서버 전용 — 절대 프론트엔드에 노출 금지)
SUPABASE_URL=                          # Supabase 프로젝트 URL
SUPABASE_SERVICE_KEY=                  # Supabase service_role key (전체 권한)

# 이메일 발송
RESEND_API_KEY=                        # Resend API 키 (문의폼 알림 이메일)
INSTRUCTOR_EMAIL=chutzrit@gmail.com    # 알림 수신 이메일

# 서버 설정
FRONTEND_URL=http://localhost:5174     # CORS 허용 오리진
```

### 키 발급 방법

| 서비스 | 발급 위치 |
|---|---|
| Notion API | [notion.so/my-integrations](https://www.notion.so/my-integrations) |
| Supabase | 프로젝트 Settings → API |
| Resend | [resend.com](https://resend.com) → API Keys |
| GA4 | Google Analytics → 관리 → 데이터 스트림 |
| Hotjar | Hotjar → Sites → Tracking Code |

> Notion/Supabase 키 없이도 **mock 데이터로 로컬 실행 가능**합니다.

---

## 기획서

[plans/2026-05-05-instructor-portfolio.md](plans/2026-05-05-instructor-portfolio.md)