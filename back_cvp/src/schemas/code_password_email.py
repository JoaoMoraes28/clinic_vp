from pydantic import BaseModel, Field
from typing import Literal

class CodePasswordEmailWrite(BaseModel):
    id_user: int
    role_user: Literal["doctor", "recepcionist", "admin"]
    code: str