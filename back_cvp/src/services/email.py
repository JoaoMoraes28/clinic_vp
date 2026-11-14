from sqlalchemy.orm import Session
from src.repositories.email import send_email
from src.schemas.email import SendEmail
from .password import code_email
from src.services.code_password_email import registry_code_email_password
from src.schemas.code_password_email import CodePasswordEmailWrite


async def valide_send_email(dest_data: SendEmail, db: Session):
  try:
      code = code_email.upper()
      code_array = list(code)

      code_password = CodePasswordEmailWrite(
         id_user=dest_data.id_user,
         code=code,
         role_user=dest_data.role,
      )

      response = await registry_code_email_password(code_password ,db)

      if not response:
         raise

      html = f"""<div>
        <h1>Olá {dest_data.name}</h1>
        <p>Este é seu código para redefinição de senha:</p>

        <div style="display: flex; width: 100%; margin-top: 32px;">
          <div style="display: flex; justify-content: center; align-items: center; margin-left: 8px; font-size: 26px; width: 35px; height: 50px; border-style: solid; border-width: 2px; border-color: #27649E;">{code_array[0]}</div>
          <div style="display: flex; justify-content: center; align-items: center; margin-left: 8px; font-size: 26px; width: 35px; height: 50px; border-style: solid; border-width: 2px; border-color: #27649E;">{code_array[1]}</div>
          <div style="display: flex; justify-content: center; align-items: center; margin-left: 8px; font-size: 26px; width: 35px; height: 50px; border-style: solid; border-width: 2px; border-color: #27649E;">{code_array[2]}</div>
          <div style="display: flex; justify-content: center; align-items: center; margin-left: 8px; font-size: 26px; width: 35px; height: 50px; border-style: solid; border-width: 2px; border-color: #27649E;">{code_array[3]}</div>
          <div style="display: flex; justify-content: center; align-items: center; margin-left: 8px; font-size: 26px; width: 35px; height: 50px; border-style: solid; border-width: 2px; border-color: #27649E;">{code_array[4]}</div>
          <div style="display: flex; justify-content: center; align-items: center; margin-left: 8px; font-size: 26px; width: 35px; height: 50px; border-style: solid; border-width: 2px; border-color: #27649E;">{code_array[5]}</div>
        </div>
        
        <p style="margin-top: 32px;">Você tem 10 minutos para redefinir sua senha!</p>
      </div>"""

      response_email = await send_email(dest_data.dest, "Redefinição de senha", html)

      if not response_email:
         raise

      db.commit()

      return True
  
  except Exception:
    db.rollback()
    raise
