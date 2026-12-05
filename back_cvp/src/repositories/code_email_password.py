from sqlalchemy.orm import Session
from sqlalchemy import update

from datetime import datetime, timezone, timedelta

from typing import Literal

from src.schemas.code_password_email import CodePasswordEmailWrite

from src.database.models.code_password_email import CodePasswordEmail


def select_code_password_email(
    id_user: int, role: str, db: Session, params: Literal["valide", "exist"]
):
    if params == "valide":
        code_email = (
            db.query(CodePasswordEmail)
            .filter(CodePasswordEmail.id_user == id_user)
            .filter(CodePasswordEmail.role_user == role)
            .first()
        )

        if not code_email:
            return None

        difference_time = datetime.now(timezone.utc) - code_email.create_in
        valid_time = timedelta(0, 0, 0, 0, 10, 0, 0)

        if difference_time < valid_time:
            return code_email

        else:
            return None

    else:
        return (
            db.query(CodePasswordEmail)
            .filter(CodePasswordEmail.id_user == id_user)
            .filter(CodePasswordEmail.role_user == role)
            .first()
        )


def insert_code_password_email(code: CodePasswordEmailWrite, db: Session):
    new_code = CodePasswordEmail(**code.model_dump())

    db.add(new_code)
    db.flush()

    return True


def update_code_password_email(code: CodePasswordEmailWrite, db: Session):
    script = (
        update(CodePasswordEmail)
        .where((CodePasswordEmail.id_user == code.id_user))
        .where(CodePasswordEmail.role_user == code.role_user)
        .values({"code": code.code, "create_in": datetime.now(timezone.utc)})
    )

    result = db.execute(script)
    db.flush()

    if result.rowcount == 0 or result.rowcount > 1:
        return False

    return True
