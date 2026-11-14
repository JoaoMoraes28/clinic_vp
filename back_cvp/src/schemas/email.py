from pydantic import BaseModel, EmailStr
from typing import Literal

class SendEmail(BaseModel):
    id_user: int
    name: str
    dest: EmailStr
    role: Literal["doctor", "recepcionist", "admin"]