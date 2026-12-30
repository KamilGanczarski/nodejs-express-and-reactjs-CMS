from typing import Annotated
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi import Depends, Request, Response, HTTPException
from fastapi.responses import JSONResponse
import redis
import uuid
import json
import time
from pwdlib import PasswordHash
from app.config.settings import Settings, get_settings
from app.types.login import Login_request_body
from app.utils.users import get_user, get_user_to_login


settings: Annotated[Settings, Depends(get_settings)] = get_settings()
# Redis as the session store for shared access across servers
session_store = redis.Redis(host="localhost", port=6379, db=0, password=settings.redis_password)
password_hash = PasswordHash.recommended()


def verify_password(password, stored_hash):
    return password_hash.verify(password, stored_hash)


async def login_user(login_request: Login_request_body, response: Response, db: AsyncSession):
    # Authenticate user and create a session
    login = login_request.login
    password = login_request.password

    # Validate credentials
    user = await get_user_to_login(db, login)

    if not user or not verify_password(password, user.password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    # Create a new session
    session_id = str(uuid.uuid4())
    session_data = {
        "user_id": user.id,
        "login": user.login,
        "created_at": time.time()
    }

    # Store session in Redis with expiration
    session_store.setex(
        f"session:{session_id}",
        86400,
        json.dumps(session_data)
    )

    # Set the session cookie
    response = JSONResponse({"message": "Logged in"})
    response.set_cookie(
        key="session_id",
        value=session_id,
        httponly=True,                            # Not accessible via JavaScript
        secure=settings.node_env == 'production', # Only sent over HTTPS
        samesite="lax",                           # Helps mitigate CSRF; still validate CSRF tokens for state-changing requests
        max_age=settings.session_ttl
    )

    return response


def get_current_user_session(request: Request):
    # Extract the current user from the session cookie
    session_id = request.cookies.get("session_id")
    if not session_id:
        raise HTTPException(status_code=401, detail="No session")

    # Look up the session in Redis
    session_data = session_store.get(f"session:{session_id}")
    if not session_data:
        raise HTTPException(status_code=401, detail="Session expired")

    return json.loads(session_data)


async def get_current_user(request: Request, db: AsyncSession):
    session = get_current_user_session(request)
    return await get_user(db, session['login'])


def logout_user(request: Request):
    # Destroy the session
    session_id = request.cookies.get("session_id")
    if session_id:
        session_store.delete(f"session:{session_id}")

    response = JSONResponse({"message": "Logged out"})
    response.delete_cookie("session_id")
    return response
