from fastapi import APIRouter
from api.models.contact import ContactRequest, ContactResponse
from api.services.supabase_service import save_contact
from api.services.email_service import send_contact_notification

router = APIRouter(prefix="/contact", tags=["contact"])


@router.post("", response_model=ContactResponse)
async def submit_contact(data: ContactRequest) -> ContactResponse:
    """문의 폼 제출을 처리합니다.

    Supabase에 문의 데이터를 저장하고 강사 이메일로 알림을 발송합니다.
    저장 또는 이메일 발송 실패 시에도 사용자에게는 성공 응답을 반환합니다
    (내부 오류는 콘솔에 출력).

    Args:
        data (ContactRequest): 문의자 이름, 이메일, 문의 유형, 메시지.

    Returns:
        ContactResponse: 성공 여부(True)와 안내 메시지("24시간 내 답변드리겠습니다.").
    """
    await save_contact(data)
    await send_contact_notification(data)
    return ContactResponse(success=True, message="24시간 내 답변드리겠습니다.")
