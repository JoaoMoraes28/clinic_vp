from pydantic import BaseModel, EmailStr, Field
from typing import Optional

from src.schemas.address import AddressWithUfStr

class DemoResponse(BaseModel):
    id: int
    name: str = Field(..., max_length=255)
    cpf: str = Field(..., max_length=11)
    phone: str = Field(..., max_length=11)
    email: EmailStr = Field(..., max_length=255)
    photo: Optional[str] = Field(None, max_length=255)
    gender: str
    must_change_password: bool


class DemoDataResponse(BaseModel):
    demo: DemoResponse
    address: AddressWithUfStr