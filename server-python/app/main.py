from app.routers import authorization, users
from app.config.settings import Settings, get_settings
from fastapi import FastAPI, Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from typing import Annotated


settings: Annotated[Settings, Depends(get_settings)] = get_settings()
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.frontend_host.split(", "),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(authorization.router)
app.include_router(users.router)


@app.get("/env")
async def info():
    return settings


@app.get("/")
async def root():
    return {"message": "Hello!"}
