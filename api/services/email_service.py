import resend

from api.core.config import get_settings
from api.models.contact import ContactRequest


async def send_contact_notification(data: ContactRequest) -> None:
    """문의 폼 내용을 강사 이메일로 발송합니다.

    Resend API를 통해 강사 이메일로 문의자 정보와 메시지를 전달합니다.
    RESEND_API_KEY가 설정되지 않은 경우 콘솔에 출력하는 mock 모드로 동작합니다.

    Args:
        data (ContactRequest): 문의자 이름, 이메일, 문의 유형, 메시지.

    Returns:
        None
    """
    settings = get_settings()

    subject = f"[포트폴리오 문의] {data.inquiry_type} - {data.name}"
    body = f"""
이름: {data.name}
이메일: {data.email}
문의 유형: {data.inquiry_type}

메시지:
{data.message}
""".strip()

    if not settings.resend_api_key:
        print(f"[MOCK EMAIL] To: {settings.instructor_email}")
        print(f"Subject: {subject}")
        print(f"Body:\n{body}")
        return

    try:
        resend.api_key = settings.resend_api_key
        resend.Emails.send({
            "from": "onboarding@resend.dev",
            "to": settings.instructor_email,
            "reply_to": data.email,
            "subject": subject,
            "text": body,
        })
    except Exception as e:
        print(f"Resend error: {e}")
