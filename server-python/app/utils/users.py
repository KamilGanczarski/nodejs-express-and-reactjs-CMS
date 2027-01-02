from fastapi import HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text
from app.types.user import User


async def get_users(db: AsyncSession) -> list[User]:
    try:
        query: str = text("""SELECT * FROM users""")
        result = await db.execute(query)
        return result.mappings().all()

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


async def get_user_to_login(db: AsyncSession, login: str) -> User:
    try:
        query: str = text("""SELECT * FROM users WHERE login = :login""")
        data = {"login": login}
        result = await db.execute(query, data)
        user = result.mappings().fetchone()

        if not user:
            raise HTTPException(status_code=401, detail="Invalid credentials")

        return user

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


async def get_user(db: AsyncSession, login: str) -> User:
    try:
        query: str = text("""SELECT * FROM users WHERE login = :login""")
        data = {"login": login}
        result = await db.execute(query, data)
        user = result.mappings().fetchone()

        if not user:
            raise HTTPException(status_code=404, detail="No user found: " + login)

        return user

    except Exception as e:
        raise HTTPException(status_code=404, detail="No user found: " + login)
