from fastapi import APIRouter
from api.services.notion_service import get_lectures, get_testimonials

router = APIRouter(prefix="/content", tags=["content"])


@router.get("/lectures")
async def lectures() -> dict:
    """공개 강의 목록을 반환합니다.

    Notion API 키가 설정된 경우 실시간 데이터를, 미설정 시 mock 데이터를 반환합니다.
    응답 데이터는 캐시(TTL 3600초)를 통해 Notion API 호출 횟수를 제한합니다.

    Returns:
        dict: {"data": list[dict]} 형태. 각 항목은 Lecture 모델의 직렬화 결과.
    """
    data = await get_lectures()
    return {"data": [item.model_dump() for item in data]}


@router.get("/testimonials")
async def testimonials() -> dict:
    """공개 수강생 후기 목록을 반환합니다.

    Notion API 키가 설정된 경우 실시간 데이터를, 미설정 시 mock 데이터를 반환합니다.
    응답 데이터는 캐시(TTL 3600초)를 통해 Notion API 호출 횟수를 제한합니다.

    Returns:
        dict: {"data": list[dict]} 형태. 각 항목은 Testimonial 모델의 직렬화 결과.
    """
    data = await get_testimonials()
    return {"data": [item.model_dump() for item in data]}
