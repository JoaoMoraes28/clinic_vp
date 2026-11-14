from sqlalchemy.orm import Session

from src.exception.exceptions import raise_not_found
from src.exception.exceptions import raise_invalid_credentials

from src.repositories import code_email_password as code_email_password_dao

from src.schemas.code_password_email import CodePasswordEmailWrite

from src.security import password_hash


async def registry_code_email_password(new_code: CodePasswordEmailWrite, db: Session):
    code_exist = await code_email_password_dao.select_code_password_email(new_code.id_user, new_code.role_user, db, "exist")

    code_hashed = password_hash.hash_password(new_code.code)

    code_insert = CodePasswordEmailWrite(
        code=code_hashed,
        id_user=new_code.id_user,
        role_user=new_code.role_user
    )

    if not code_exist:
        await code_email_password_dao.insert_code_password_email(code_insert, db)

    else:
        await code_email_password_dao.update_code_password_email(code_insert, db)

    return True


async def verify_code_password_email(code: CodePasswordEmailWrite, db: Session):
    code_db = await code_email_password_dao.select_code_password_email(code.id_user, code.role_user, db, "valide")

    if not code_db:
        raise_not_found("code_password_email", code.id_user)

    valid_code = password_hash.verify_password_hash(code.code.upper(), code_db.code)

    if not valid_code:
        raise_invalid_credentials()

    return True