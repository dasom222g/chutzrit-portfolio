# Python 백엔드 코드 규칙 — api/

이 디렉토리(FastAPI 백엔드) 내 모든 Python 코드에 적용됩니다.

---

## Docstring 규칙 (필수)

모든 함수·메서드에 아래 형식의 Docstring을 작성합니다.  
**역할 설명만 쓰는 것은 불충분합니다. Args와 Returns를 반드시 포함하고, 각 파라미터 옆에 데이터 타입도 명시하세요.**

### 기본 형식

```python
def function_name(param1: Type, param2: Type) -> ReturnType:
    """한 줄 역할 요약.

    더 자세한 설명이 필요하면 여기에 추가 (선택).

    Args:
        param1 (Type): 파라미터 설명. 허용 값 범위나 예시 포함.
        param2 (Type | None): 파라미터 설명.

    Returns:
        ReturnType: 반환값 설명. 구조·정렬 기준·특수 케이스(빈 리스트 조건 등) 명시.

    Raises:
        ExceptionType: 어떤 상황에서 발생하는지 설명 (해당하는 경우).
    """
```

### 실제 작성 예시

```python
async def get_lectures(platform: str | None = None) -> list[Lecture]:
    """Notion DB에서 공개 강의 목록을 조회합니다. API 키 미설정 시 mock 데이터를 반환합니다.

    Args:
        platform (str | None): 필터링할 플랫폼명 (예: "Udemy", "멀티캠퍼스"). None이면 전체 반환.

    Returns:
        list[Lecture]: 공개(is_public=True)인 Lecture 객체 리스트. order 필드 기준 오름차순 정렬.
            Notion API 키가 없거나 호출 실패 시 하드코딩된 mock 데이터 반환.
    """

async def save_contact(data: ContactRequest) -> bool:
    """문의 폼 데이터를 Supabase contacts 테이블에 저장합니다.

    Args:
        data (ContactRequest): 사용자가 제출한 문의 데이터.
            name, email, inquiry_type, message 필드 포함.

    Returns:
        bool: 저장 성공 시 True, Supabase 오류 발생 시 False.
    """

def build_cache_key(db_id: str, filters: dict[str, str]) -> str:
    """Notion DB 조회 결과를 캐싱하기 위한 고유 키를 생성합니다.

    Args:
        db_id (str): Notion 데이터베이스 ID (UUID 형식).
        filters (dict[str, str]): 조회에 사용된 필터 딕셔너리.
            동일 조건은 동일 키를 반환해야 하므로 정렬 후 직렬화.

    Returns:
        str: "{db_id}:{sorted_filters_hash}" 형태의 캐시 키.
    """
```

### 짧은 유틸 함수도 예외 없음

```python
def format_hours(hours: int) -> str:
    """정수형 시간을 "630시간+" 형태의 표시 문자열로 변환합니다.

    Args:
        hours (int): 원본 시간 수 (양의 정수).

    Returns:
        str: "{hours}시간+" 형태의 문자열. 예: 630 → "630시간+"
    """
    return f"{hours}시간+"
```

---

## 타입 힌팅 규칙

```python
# ✅ 올바른 예
async def get_lectures() -> list[Lecture]: ...
def save_contact(data: ContactRequest) -> bool: ...
def find_by_email(email: str) -> Subscriber | None: ...

# ❌ 잘못된 예 — 타입 힌팅 없음
async def get_lectures(): ...
def save_contact(data): ...
```

- `Optional[X]` 대신 `X | None` 사용 (Python 3.10+)
- `List[X]` 대신 `list[X]`, `Dict[K, V]` 대신 `dict[K, V]`

---

## 환경변수 규칙

- API 키, DB 연결 정보 등 민감 정보는 반드시 `.env` 파일에만 보관
- 코드 내 하드코딩 절대 금지: `api_key = "sk-..."` ❌
- `api/core/config.py`의 `Settings` 클래스를 통해서만 환경변수 접근
- 관리 파일 명세: 프로젝트 루트 `README.md`의 "환경변수 관리" 섹션 참고

```python
# ✅ 올바른 예
from api.core.config import get_settings
settings = get_settings()
key = settings.notion_api_key

# ❌ 잘못된 예
import os
key = os.environ.get("NOTION_API_KEY")  # config 우회 금지
```

---

## 에러 처리

외부 API(Notion, Supabase) 호출은 반드시 try/except로 감싸고, 실패 시 mock 데이터로 fallback:

```python
try:
    result = await notion_client.databases.query(...)
except Exception:
    return MOCK_LECTURES  # graceful fallback
```
