from fastapi import APIRouter
from api.models.subscribe import SubscribeRequest, SubscribeResponse
from api.services.supabase_service import save_subscriber

router = APIRouter(prefix="/subscribe", tags=["subscribe"])


@router.post("", response_model=SubscribeResponse)
async def subscribe(data: SubscribeRequest) -> SubscribeResponse:
    """뉴스레터 구독 신청을 처리합니다.

    Supabase newsletter_subscribers 테이블에 이메일을 upsert 방식으로 저장합니다.
    동일 이메일이 이미 존재하면 중복 저장 없이 성공으로 처리됩니다.

    Args:
        data (SubscribeRequest): 구독 신청 이메일 주소.

    Returns:
        SubscribeResponse: 성공 여부(True)와 안내 메시지("구독해주셔서 감사합니다!").
    """
    await save_subscriber(data)
    return SubscribeResponse(success=True, message="구독해주셔서 감사합니다!")
