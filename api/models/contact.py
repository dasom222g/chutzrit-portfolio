from pydantic import BaseModel, EmailStr
from enum import Enum


class InquiryType(str, Enum):
    """문의 유형 열거형.

    Contact 폼에서 사용자가 선택할 수 있는 문의 유형을 정의합니다.
    """

    personal = "개인수강"
    corporate = "기업출강"
    collaboration = "공동기획"


class ContactRequest(BaseModel):
    """문의 폼 제출 요청 스키마.

    Attributes:
        name (str): 문의자 이름.
        email (EmailStr): 문의자 이메일 주소. Pydantic이 형식 유효성을 검사합니다.
        inquiry_type (InquiryType): 문의 유형 (개인수강 / 기업출강 / 공동기획).
        message (str): 문의 내용.
    """

    name: str
    email: EmailStr
    inquiry_type: InquiryType
    message: str


class ContactResponse(BaseModel):
    """문의 폼 제출 응답 스키마.

    Attributes:
        success (bool): 저장 및 이메일 발송 성공 여부.
        message (str): 사용자에게 표시할 안내 메시지.
    """

    success: bool
    message: str
