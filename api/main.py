from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.core.config import get_settings
from api.routers import contact, subscribe, content

settings = get_settings()

app = FastAPI(title="후츠릿 포트폴리오 API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_url, "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(contact.router)
app.include_router(subscribe.router)
app.include_router(content.router)


@app.get("/health")
async def health():
    return {"status": "ok"}