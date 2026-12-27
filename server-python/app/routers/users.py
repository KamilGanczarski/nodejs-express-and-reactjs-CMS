from app.db.db_connection import get_db
from app.types.user import User
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.utils.session_authorization import get_current_user_session
from app.utils.users import get_user, get_users


router = APIRouter(
    prefix="/users",
    tags=["users"],
    dependencies=[Depends(get_current_user_session)],
    responses={404: {"description": "Not found"}},
)


@router.get("/")
async def get_users_api(db: AsyncSession = Depends(get_db)) -> list[User]:
    return await get_users(db)


@router.get("/{login}")
async def get_user_api(login: str, db: AsyncSession = Depends(get_db)) -> User:
    return await get_user(db, login)
