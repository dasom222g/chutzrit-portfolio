# 프로젝트 가이드 — 후츠릿 강사 포트폴리오

Claude Code와 모든 서브에이전트가 이 파일을 자동으로 참조합니다.

## 프로젝트 개요

강사 후츠릿(LLM & AI 개발 강사)의 포트폴리오 웹사이트.
기술 스택: React + Vite (FE) / Python FastAPI (BE) / Supabase / Notion API

## 로컬 실행

```bash
# 프론트엔드 (http://localhost:5173)
yarn dev

# 백엔드 (http://localhost:8000)
source .venv/bin/activate
uvicorn api.main:app --reload --port 8000
```

> **패키지 매니저**: 프론트엔드는 **yarn** 사용. `npm install`, `npm run` 등 npm 명령어 사용 금지.
> 새 패키지 추가: `yarn add <package>`, 개발 의존성: `yarn add -D <package>`

---

## 코드 스타일 가이드

### Python (FastAPI 백엔드)

- **버전**: Python 3.11+ 문법 사용 (`match`, `X | Y` 유니온 타입, `list[T]` 등)
- **타입 힌팅**: 모든 함수 파라미터와 반환값에 타입 힌팅 필수
- **Docstring**: 모든 함수에 역할 설명 + Args + Returns 포함 필수. 각 파라미터 옆에 **(타입)** 명시. 한 줄 설명으로 끝내지 말 것.
  ```python
  async def get_lectures(platform: str | None = None) -> list[Lecture]:
      """Notion DB에서 공개 강의 목록을 조회합니다. API 키 미설정 시 mock 데이터를 반환합니다.

      Args:
          platform (str | None): 필터링할 플랫폼명 (예: "Udemy"). None이면 전체 반환.

      Returns:
          list[Lecture]: 공개(is_public=True)인 강의 목록. order 기준 오름차순 정렬.
      """
  ```
- 상세 규칙 및 추가 예시: `api/CLAUDE.md` 참고
- **유니온 타입**: `Optional[X]` 대신 `X | None` 사용
- **내장 컬렉션 타입**: `List[X]` 대신 `list[X]`, `Dict[K, V]` 대신 `dict[K, V]`
- **Pydantic**: v2 문법 사용 (`model_dump()`, `model_validate()`)
- 상세 규칙은 `api/CLAUDE.md` 참고

### TypeScript / React (프론트엔드)

- **패키지 매니저**: yarn 전용 (`npm` 명령어 사용 금지)
- **strict mode**: tsconfig의 `"strict": true` 유지
- **컴포넌트**: 함수형 컴포넌트 + export default
- **import**: 절대경로 `@/` 사용 (`../../` 금지)
- **주석**: 컴포넌트·함수·훅마다 역할 주석 필수. 읽는 사람이 코드를 열지 않고도 역할을 파악할 수 있어야 함.
  ```tsx
  /**
   * 섹션 진입 시 fade-in + slide-up 애니메이션을 트리거하는 훅.
   * IntersectionObserver 기반으로 once:true (한 번만 재생).
   *
   * @returns [ref, controls] - ref를 motion.div에 연결하고, controls로 animate 제어
   */
  export function useScrollAnimation() { ... }

  /**
   * Hero 섹션 — 첫인상 형성과 핵심 가치 전달.
   * 강사 철학 헤드라인, 온라인 수강생 수치 배지, B2C/B2B CTA 버튼을 포함.
   */
  export default function Hero() { ... }
  ```

### 공통

- **환경변수**: API 키 등 민감정보는 반드시 `.env`에만 관리. 코드에 직접 하드코딩 절대 금지.
  - 관리 파일 명세: `README.md`의 "환경변수 관리" 섹션 참고
- **에러 처리**: 외부 API(Notion, Supabase) 실패 시 mock 데이터로 graceful fallback
- **강사 정보 수치**: `src/constants/instructor.ts`에서 중앙 관리 (코드에 직접 숫자 삽입 금지)

---

## 디렉토리 구조 요약

```
src/              # React 프론트엔드
api/              # FastAPI 백엔드
supabase/         # DB 마이그레이션
docs/             # 핸드오프 및 가이드
plans/            # 기획서
.claude/agents/   # 서브에이전트 정의 (10개)
```