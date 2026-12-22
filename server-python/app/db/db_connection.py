from typing import Annotated
from fastapi import Depends
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine
from sqlalchemy.orm import sessionmaker
from app.config.settings import Settings, get_settings


settings: Annotated[Settings, Depends(get_settings)] = get_settings()
engine = create_async_engine(settings.postgresql_uri, echo=True)
async_session = sessionmaker(engine, expire_on_commit=False, class_=AsyncSession)    


async def get_db():
    async with async_session() as session:
        yield session
