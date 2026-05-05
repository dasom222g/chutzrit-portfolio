from api.core.config import get_settings
from api.core.cache import cache
from api.models.content import Lecture, Testimonial

MOCK_LECTURES: list[Lecture] = [
    Lecture(id="1", title="ChatGPT API로 웹서비스 개발하기", platform="Udemy",
            period="2024.05~현재", students="243명", hours="447시간+",
            description="Express, React, OpenAI API를 활용한 풀스택 AI 웹서비스 구축 실습. Udemy 부수강사 선정.", order=1),
    Lecture(id="2", title="프론트엔드부터 만드는 AI 챗봇 with ChatGPT API", platform="멀티캠퍼스",
            period="2024.11~현재", description="HTML/CSS/JS/React 기초부터 OpenAI API 기반 AI 챗봇 구축까지.", order=2),
    Lecture(id="3", title="Node.js와 MongoDB로 배우는 풀스택 자바스크립트 프로젝트", platform="멀티캠퍼스",
            period="2025.07~현재", description="Node.js/Express/MongoDB 풀스택 백엔드 + React 프론트엔드 아우르는 과정.", order=3),
    Lecture(id="4", title="개발 생산성 향상을 위한 바이브코딩 프롬프트 패턴", platform="멀티캠퍼스",
            period="2025.12", description="Cursor AI 코딩 도구로 개발 생산성을 극대화하는 바이브코딩 실습.", order=4),
    Lecture(id="5", title="초격차 캠프 (Python/FastAPI + AI 파이프라인)", platform="오즈코딩스쿨",
            period="2025.07~2025.11", description="Python/기초 · FastAPI 기반 AI 서버 설계·구현, GitHub 데이터 크롤링 AI 파이프라인 구축.", order=5),
    Lecture(id="6", title="AI 텍스케어 초격차 캠프", platform="오즈코딩스쿨",
            period="2025.11~2026.01", description="Pandas로 텍스케어 데이터 전처리 및 분석, AI 모델링을 위한 수치·통계 시각화 실습.", order=6),
    Lecture(id="7", title="삼성전자 맞춤형 RAG 기초/심화", platform="갭스랩",
            period="2026.04", description="Naive RAG부터 Agentic RAG까지 단계별 구현, LangGraph 기반 자가 검증 루프 설계.", order=7),
    Lecture(id="8", title="개발 부트캠프 (HTML/CSS/JS/React/Firebase)", platform="오즈코딩스쿨",
            period="2024.08~2024.10", hours="116H", description="MVP 웹서비스 개발 부트캠프.", order=8),
    Lecture(id="9", title="미래내일일경험 IT실무부", platform="한국취업센터",
            period="2024.06", hours="16H", description="React와 Tailwind CSS 기반 실무형 화면 구현 및 팀 프로젝트 지도.", order=9),
    Lecture(id="10", title="React 집중 완성반", platform="자체 운영",
            period="2023.06", hours="약 40H", description="JavaScript 기초부터 React 실전까지 4주 완성 과정.", order=10),
]

MOCK_TESTIMONIALS: list[Testimonial] = [
    Testimonial(
        id="1",
        nickname="울고있는 제이지",
        content="너무 재밌어서 어제 수업 듣고 집 가서 코드 만져서 진행도 해봤습니다 😆 강사님이 초반에 스토리텔링 해주신 거 보고 공감도 가고 용기도 얻었습니다. 비전공자로 시작해서 공부하는 중인데 그 속에서 성장하는 모습이 보여서 또 놓지 못하고 있습니다 ㅎㅎ 3일 동안 좋은 수업 감사합니다!",
        lecture_name="React 관련 강의",
        order=1,
    )
]


async def get_lectures() -> list[Lecture]:
    """Notion DB에서 공개 강의 목록을 조회합니다. API 키 미설정 시 mock 데이터를 반환합니다.

    캐시(TTL 3600초)를 먼저 확인하고, 캐시 미스 시 Notion API를 호출합니다.
    Notion API 키가 없거나 호출 실패 시 MOCK_LECTURES를 반환해 서비스가 중단되지 않습니다.

    Returns:
        list[Lecture]: 공개(is_public=True)인 강의 목록. order 필드 기준 오름차순 정렬.
            Notion 연동 불가 시 하드코딩된 10개 mock 강의 반환.
    """
    settings = get_settings()
    cached = cache.get("lectures")
    if cached:
        return cached

    if not settings.notion_api_key:
        return MOCK_LECTURES

    try:
        from notion_client import AsyncClient
        notion = AsyncClient(auth=settings.notion_api_key)
        response = await notion.databases.query(
            database_id=settings.notion_lectures_db_id,
            filter={"property": "공개여부", "checkbox": {"equals": True}},
            sorts=[{"property": "정렬순서", "direction": "ascending"}],
        )
        lectures = [_parse_lecture(page) for page in response["results"]]
        cache.set("lectures", lectures, ttl=3600)
        return lectures
    except Exception:
        return MOCK_LECTURES


async def get_testimonials() -> list[Testimonial]:
    """Notion DB에서 공개 수강생 후기 목록을 조회합니다. API 키 미설정 시 mock 데이터를 반환합니다.

    캐시(TTL 3600초)를 먼저 확인하고, 캐시 미스 시 Notion API를 호출합니다.
    Notion API 키가 없거나 호출 실패 시 MOCK_TESTIMONIALS를 반환해 서비스가 중단되지 않습니다.

    Returns:
        list[Testimonial]: 공개(is_public=True)인 후기 목록. order 필드 기준 오름차순 정렬.
            Notion 연동 불가 시 하드코딩된 1개 mock 후기 반환.
    """
    settings = get_settings()
    cached = cache.get("testimonials")
    if cached:
        return cached

    if not settings.notion_api_key:
        return MOCK_TESTIMONIALS

    try:
        from notion_client import AsyncClient
        notion = AsyncClient(auth=settings.notion_api_key)
        response = await notion.databases.query(
            database_id=settings.notion_testimonials_db_id,
            filter={"property": "공개여부", "checkbox": {"equals": True}},
            sorts=[{"property": "노출순서", "direction": "ascending"}],
        )
        testimonials = [_parse_testimonial(page) for page in response["results"]]
        cache.set("testimonials", testimonials, ttl=3600)
        return testimonials
    except Exception:
        return MOCK_TESTIMONIALS


def _parse_lecture(page: dict) -> Lecture:
    """Notion API 응답의 page 객체를 Lecture 모델로 변환합니다.

    Args:
        page (dict): Notion databases.query 응답의 단일 page 객체.
            properties 키 하위에 강의명, 플랫폼 등 Notion DB 필드가 포함됩니다.

    Returns:
        Lecture: 변환된 강의 데이터. 필드가 비어 있으면 빈 문자열 또는 0으로 기본값 처리.
    """
    props = page["properties"]
    return Lecture(
        id=page["id"],
        title=props.get("강의명", {}).get("title", [{}])[0].get("plain_text", ""),
        platform=props.get("플랫폼", {}).get("select", {}).get("name", ""),
        period=props.get("기간", {}).get("rich_text", [{}])[0].get("plain_text", ""),
        students=props.get("수강생수", {}).get("rich_text", [{}])[0].get("plain_text"),
        hours=props.get("누적시간", {}).get("rich_text", [{}])[0].get("plain_text"),
        description=props.get("강의내용", {}).get("rich_text", [{}])[0].get("plain_text", ""),
        order=props.get("정렬순서", {}).get("number", 0) or 0,
    )


def _parse_testimonial(page: dict) -> Testimonial:
    """Notion API 응답의 page 객체를 Testimonial 모델로 변환합니다.

    Args:
        page (dict): Notion databases.query 응답의 단일 page 객체.
            properties 키 하위에 닉네임, 후기내용 등 Notion DB 필드가 포함됩니다.

    Returns:
        Testimonial: 변환된 후기 데이터. 필드가 비어 있으면 빈 문자열 또는 0으로 기본값 처리.
    """
    props = page["properties"]
    return Testimonial(
        id=page["id"],
        nickname=props.get("닉네임", {}).get("title", [{}])[0].get("plain_text", ""),
        content=props.get("후기내용", {}).get("rich_text", [{}])[0].get("plain_text", ""),
        lecture_name=props.get("수강강의", {}).get("rich_text", [{}])[0].get("plain_text", ""),
        order=props.get("노출순서", {}).get("number", 0) or 0,
    )
