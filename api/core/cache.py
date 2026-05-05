import time
from typing import Any


class TTLCache:
    """만료 시간(TTL) 기반 인메모리 캐시.

    외부 API(Notion 등) 응답을 일정 시간 동안 메모리에 보관해
    반복 호출을 줄이기 위해 사용합니다.
    """

    def __init__(self) -> None:
        """캐시 저장소를 초기화합니다."""
        self._store: dict[str, tuple[Any, float]] = {}

    def get(self, key: str) -> Any | None:
        """캐시에서 값을 조회합니다. 만료된 항목은 삭제 후 None을 반환합니다.

        Args:
            key (str): 조회할 캐시 키.

        Returns:
            Any | None: 유효한 캐시 값. 키가 없거나 만료된 경우 None.
        """
        if key not in self._store:
            return None
        value, expires_at = self._store[key]
        if time.time() > expires_at:
            del self._store[key]
            return None
        return value

    def set(self, key: str, value: Any, ttl: int) -> None:
        """캐시에 값을 저장합니다.

        Args:
            key (str): 저장할 캐시 키.
            value (Any): 저장할 값.
            ttl (int): 캐시 유효 시간 (초 단위). 예: 3600이면 1시간 후 만료.
        """
        self._store[key] = (value, time.time() + ttl)


cache = TTLCache()
