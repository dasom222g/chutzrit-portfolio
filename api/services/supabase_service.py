from api.core.config import get_settings
from api.models.contact import ContactRequest
from api.models.subscribe import SubscribeRequest


async def save_contact(data: ContactRequest) -> bool:
    """문의 폼 데이터를 Supabase contacts 테이블에 저장합니다.

    Supabase URL이 설정되지 않은 경우 mock 모드로 동작해 콘솔에 내용을 출력하고 True를 반환합니다.
    Supabase 오류 발생 시 False를 반환하며 서비스를 중단하지 않습니다.

    Args:
        data (ContactRequest): 문의자 이름, 이메일, 문의 유형, 메시지.

    Returns:
        bool: 저장 성공 시 True, Supabase 오류 발생 시 False.
    """
    settings = get_settings()
    if not settings.supabase_url:
        print(f"[MOCK] Contact saved: {data.name} <{data.email}> [{data.inquiry_type}]")
        return True
    try:
        from supabase import create_client
        client = create_client(settings.supabase_url, settings.supabase_service_key)
        client.table("contacts").insert({
            "name": data.name,
            "email": data.email,
            "inquiry_type": data.inquiry_type,
            "message": data.message,
        }).execute()
        return True
    except Exception as e:
        print(f"Supabase error: {e}")
        return False


async def save_subscriber(data: SubscribeRequest) -> bool:
    """뉴스레터 구독 이메일을 Supabase newsletter_subscribers 테이블에 저장합니다.

    동일 이메일이 이미 존재하면 upsert로 중복 없이 처리합니다.
    Supabase URL이 설정되지 않은 경우 mock 모드로 동작해 콘솔에 내용을 출력하고 True를 반환합니다.

    Args:
        data (SubscribeRequest): 구독 신청 이메일 주소.

    Returns:
        bool: 저장 성공 시 True, Supabase 오류 발생 시 False.
    """
    settings = get_settings()
    if not settings.supabase_url:
        print(f"[MOCK] Subscriber saved: {data.email}")
        return True
    try:
        from supabase import create_client
        client = create_client(settings.supabase_url, settings.supabase_service_key)
        client.table("newsletter_subscribers").upsert(
            {"email": data.email}, on_conflict="email"
        ).execute()
        return True
    except Exception as e:
        print(f"Supabase error: {e}")
        return False
