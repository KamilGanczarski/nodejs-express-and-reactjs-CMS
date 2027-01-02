from pydantic import BaseModel


class Login_request_body(BaseModel):
    login: str
    password: str


class Change_password_request_body(BaseModel):
    new_password: str


class Response_body(BaseModel):
    message: str
