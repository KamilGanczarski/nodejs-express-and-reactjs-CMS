from datetime import datetime
from pydantic import BaseModel


class User(BaseModel):
    id: int
    login: str
    email: str
    description: str
    password: str | None
    password_expiry_date: datetime
    permission: int
    date: datetime
    expiry_date: datetime
    dir: str
    disabled: bool
    role_id: int
