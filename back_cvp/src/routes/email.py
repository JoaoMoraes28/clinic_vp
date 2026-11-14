from sqlalchemy.orm import Session
from src.database.connection import get_db

from fastapi import APIRouter, status, Depends

from src.services.email import valide_send_email
from src.services.code_password_email import verify_code_password_email
from src.schemas.email import SendEmail
from src.schemas.code_password_email import CodePasswordEmailWrite

from src.security.jwt import valide_token

email_routes = APIRouter(prefix="/email", tags=["Email"])


@email_routes.post(
    "",
    response_model=bool,
    status_code=status.HTTP_200_OK,
    dependencies=[Depends(valide_token)],
)
async def send_email(dest_email: SendEmail, db: Session = Depends(get_db)):
    return await valide_send_email(dest_email, db)


@email_routes.post(
    "/valide_code",
    response_model=bool,
    status_code=status.HTTP_200_OK,
    dependencies=[Depends(valide_token)]
)
async def verify_code(credentials: CodePasswordEmailWrite, db: Session = Depends(get_db)):
    return await verify_code_password_email(credentials, db)