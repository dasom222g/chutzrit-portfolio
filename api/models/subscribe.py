from pydantic import BaseModel, EmailStr


class SubscribeRequest(BaseModel):
    """뉴스레터 구독 요청 스키마.

    Attributes:
        email (EmailStr): 구독 신청 이메일 주소. Pydantic이 형식 유효성을 검사합니다.
    """

    email: EmailStr


class SubscribeResponse(BaseModel):
    """뉴스레터 구독 응답 스키마.

    Attributes:
        success (bool): Supabase 저장 성공 여부.
        message (str): 사용자에게 표시할 안내 메시지.
    """

    success: bool
    message: str
