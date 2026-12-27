from app.db.db_connection import get_db
from fastapi import APIRouter, Depends, Request, Response
from sqlalchemy.ext.asyncio import AsyncSession
from app.types.login import Login_request_body
from app.utils.session_authorization import get_current_user, login_user, logout_user


router = APIRouter(
    prefix="/auth",
    tags=["auth"],
    responses={404: {"description": "Not found"}},
)


@router.post("/login")
async def login_user_api(login_request: Login_request_body, request: Request, response: Response, db: AsyncSession = Depends(get_db)):
    return await login_user(login_request, response, db)


@router.get("/check-session")
async def check_user_session(request: Request, db: AsyncSession = Depends(get_db)):
    return await get_current_user(request, db)


@router.post("/logout")
async def logout_user_api(request: Request):
    return logout_user(request)
