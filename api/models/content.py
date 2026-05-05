from pydantic import BaseModel


class Lecture(BaseModel):
    """강의 정보 스키마.

    Notion 강의목록 DB 또는 mock 데이터에서 읽어온 강의 한 건을 나타냅니다.

    Attributes:
        id (str): 강의 고유 ID (Notion page ID 또는 mock용 문자열).
        title (str): 강의명.
        platform (str): 강의 플랫폼 (예: "Udemy", "멀티캠퍼스").
        period (str): 강의 기간 (예: "2024.05~현재").
        students (str | None): 수강생 수 표시 문자열 (예: "243명"). 미입력 시 None.
        hours (str | None): 누적 강의 시간 (예: "447시간+"). 미입력 시 None.
        description (str): 강의 내용 요약.
        is_public (bool): 포트폴리오에 공개 여부. 기본값 True.
        order (int): 목록 표시 순서. 숫자가 작을수록 앞에 표시. 기본값 0.
    """

    id: str
    title: str
    platform: str
    period: str
    students: str | None = None
    hours: str | None = None
    description: str
    is_public: bool = True
    order: int = 0


class Testimonial(BaseModel):
    """수강생 후기 스키마.

    Notion 후기 DB 또는 mock 데이터에서 읽어온 후기 한 건을 나타냅니다.

    Attributes:
        id (str): 후기 고유 ID (Notion page ID 또는 mock용 문자열).
        nickname (str): 수강생 닉네임 또는 이름.
        content (str): 후기 본문.
        lecture_name (str): 수강한 강의명.
        is_public (bool): 포트폴리오에 공개 여부. 기본값 True.
        order (int): 목록 표시 순서. 숫자가 작을수록 앞에 표시. 기본값 0.
    """

    id: str
    nickname: str
    content: str
    lecture_name: str
    is_public: bool = True
    order: int = 0
