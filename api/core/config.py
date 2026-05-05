from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """애플리케이션 환경변수 설정.

    모든 값은 프로젝트 루트의 `.env` 파일 또는 실제 환경변수에서 읽어옵니다.
    코드에 직접 값을 입력하지 마세요.
    설정 방법: 루트 `.env.template`을 복사해 `.env`로 만든 후 값을 채우세요.

    Attributes:
        supabase_url (str | None): Supabase 프로젝트 URL. None이면 mock 동작.
        supabase_service_key (str | None): Supabase service_role 키. None이면 mock 동작.
        notion_api_key (str | None): Notion Integration Token. None이면 mock 데이터 반환.
        notion_lectures_db_id (str | None): 강의목록 Notion DB ID.
        notion_blog_db_id (str | None): 블로그 Notion DB ID.
        notion_testimonials_db_id (str | None): 후기 Notion DB ID.
        resend_api_key (str | None): Resend 이메일 발송 API 키. None이면 콘솔 출력.
        instructor_email (str): 문의 알림 수신 이메일.
        frontend_url (str): CORS 허용 프론트엔드 URL.
    """

    # Supabase — None이면 서비스가 mock 모드로 동작
    supabase_url: str | None = None
    supabase_service_key: str | None = None

    # Notion CMS — None이면 mock 데이터 반환
    notion_api_key: str | None = None
    notion_lectures_db_id: str | None = None
    notion_blog_db_id: str | None = None
    notion_testimonials_db_id: str | None = None

    # Resend — None이면 콘솔에 내용 출력 (개발 환경용)
    resend_api_key: str | None = None
    instructor_email: str = "chutzrit@gmail.com"

    # CORS
    frontend_url: str = "http://localhost:5173"

    model_config = SettingsConfigDict(
        env_file=("../.env", ".env"),  # 프로젝트 루트 .env 우선, 없으면 현재 디렉토리
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",  # VITE_* 등 미정의 변수 무시
    )


@lru_cache
def get_settings() -> Settings:
    """캐싱된 Settings 인스턴스를 반환합니다.

    lru_cache로 싱글톤처럼 동작합니다. 테스트에서 설정을 바꿀 때는
    get_settings.cache_clear()를 호출하세요.

    Returns:
        Settings: 환경변수에서 읽어온 설정 객체.
    """
    return Settings()
