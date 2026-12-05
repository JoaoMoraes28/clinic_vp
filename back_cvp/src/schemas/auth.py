from pydantic import BaseModel

from src.schemas.admin import AdminResponse
from src.schemas.recepcionist import RecepcionistResponseData
from src.schemas.doctor import DoctorDataResponse
from src.schemas.demo import DemoDataResponse


class ResponseAuth(BaseModel):
    token: str
    photo: str | None
    must_change_password: bool


class ResponseQueryEmployee(BaseModel):
    id: int
    name: str
    password: str


class ResponseQueryAuth(BaseModel):
    role: str
    employee: ResponseQueryEmployee


class ResponseProfileDatas(BaseModel):
    role: str
    employee: AdminResponse | RecepcionistResponseData | DoctorDataResponse | DemoDataResponse

class CreateAuth(BaseModel):
    email: str
    password: str


class ChangePassword(BaseModel):
    old_password: str
    new_password: str
