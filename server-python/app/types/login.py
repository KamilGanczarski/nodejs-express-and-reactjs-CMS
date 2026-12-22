from pydantic import BaseModel


class Login_request_body(BaseModel):
    login: str
    password: str
