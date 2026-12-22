from pydantic import BaseModel


class User(BaseModel):
    id: int
    login: str
    email: str
    description: str
    password: str | None
    passwordExpiryDate: str
    permission: int
    date: str
    expiryDate: str
    dir: str
    disabled: bool
    role_id: int
