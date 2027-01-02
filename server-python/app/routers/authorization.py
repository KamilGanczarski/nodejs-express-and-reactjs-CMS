from app.db.db_connection import get_db
from fastapi import APIRouter, Depends, Request, Response
from sqlalchemy.ext.asyncio import AsyncSession
from app.types.login import Change_password_request_body, Login_request_body
from app.utils.session_authorization import change_password, get_current_user, get_current_user_session, login_user, logout_user
from slowapi.util import get_remote_address
from slowapi import Limiter


limiter = Limiter(key_func=get_remote_address)

router = APIRouter(
    prefix="/auth",
    tags=["auth"],
    responses={404: {"description": "Not found"}},
)


@router.post("/login")
@limiter.limit("10/minute")
async def login_user_api(request_body: Login_request_body, request: Request, response: Response, db: AsyncSession = Depends(get_db)):
    return await login_user(request_body, response, db)


@router.get("/check-session")
@limiter.limit("20/minute")
async def check_user_session(request: Request, db: AsyncSession = Depends(get_db)):
    return await get_current_user(request, db)


@router.patch("/change-password", dependencies=[Depends(get_current_user_session)])
@limiter.limit("10/minute")
async def change_password_api(request_body: Change_password_request_body, request: Request, response: Response, db: AsyncSession = Depends(get_db)):
    return await change_password(request_body, request, response, db)


@router.post("/logout")
async def logout_user_api(request: Request):
    return logout_user(request)
