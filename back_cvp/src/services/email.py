from sqlalchemy.orm import Session
from src.repositories.email import send_email
from src.schemas.email import SendEmail
from .password import code_email
from src.services.code_password_email import registry_code_email_password
from src.schemas.code_password_email import CodePasswordEmailWrite


def valide_send_email(dest_data: SendEmail, db: Session):
  try:
      code = code_email.upper()
      code_array = list(code)
      
      code_password = CodePasswordEmailWrite(
         id_user=dest_data.id_user,
         code=code,
         role_user=dest_data.role,
      )

      response = registry_code_email_password(code_password ,db)

      if not response:
         raise

      html = f"""<table width="640" border="0" cellspacing="0" cellpadding="0" align="center"
      style="border: 1px solid #dddddd; background-color: #ffffff;">
      <tbody>
        <tr>
          <td class="header-titulo" style="padding-top: 10px; padding-bottom: 10px; height: 50px;" align="center"><img style="width: 35%;" src="https://res.cloudinary.com/djdanrpm/image/upload/v1795985357/banner-log.png" alt="Clínica VP" style="display: block; border-width: 0px; border-style: solid;" />
          </td>
        </tr>
        <tr>
          <td align="center" valign="middle"
            style="font-family: Verdana, sans-serif; color: #ffffff; font-size: 18px; line-height: 1; padding: 10px 15px; background-color: #44587E;">
            Redefinição de senha</td>
        </tr>
        <tr>
          <td>
            <table width="100%" border="0" cellspacing="0" cellpadding="0">
              <tbody>
                <tr>
                  <td valign="top">
                    <table width="100%" border="0" cellspacing="0" cellpadding="0">
                      <tbody>
                        <tr>
                          <td
                            style="padding:30px 30px 40px 30px; font-family:Verdana,sans-serif; color:#666; font-size:14px; line-height:1.3; border-bottom:1px solid #ddd;">
                            <p style="font-size: 18px">Olá {dest_data.name},</p>
                            <p>Este é seu código para redefinição de senha:</p>

                            <div style="display: flex; width: 100%; margin-top: 32px;">
                              <div
                                style="display: flex; justify-content: center; align-items: center; margin-left: 8px; font-size: 26px; width: 35px; height: 50px; border-style: solid; border-width: 2px; border-color: #27649E;">
                                {code_array[0]}</div>
                              <div
                                style="display: flex; justify-content: center; align-items: center; margin-left: 8px; font-size: 26px; width: 35px; height: 50px; border-style: solid; border-width: 2px; border-color: #27649E;">
                                {code_array[1]}</div>
                              <div
                                style="display: flex; justify-content: center; align-items: center; margin-left: 8px; font-size: 26px; width: 35px; height: 50px; border-style: solid; border-width: 2px; border-color: #27649E;">
                                {code_array[2]}</div>
                              <div
                                style="display: flex; justify-content: center; align-items: center; margin-left: 8px; font-size: 26px; width: 35px; height: 50px; border-style: solid; border-width: 2px; border-color: #27649E;">
                                {code_array[3]}</div>
                              <div
                                style="display: flex; justify-content: center; align-items: center; margin-left: 8px; font-size: 26px; width: 35px; height: 50px; border-style: solid; border-width: 2px; border-color: #27649E;">
                                {code_array[4]}</div>
                              <div
                                style="display: flex; justify-content: center; align-items: center; margin-left: 8px; font-size: 26px; width: 35px; height: 50px; border-style: solid; border-width: 2px; border-color: #27649E;">
                                {code_array[5]}</div>
                            </div>

                            <p style="margin-top: 32px;">Você tem 10 minutos para redefinir sua senha!</p>
                          </td>
                        </tr>
                        <tr>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
        <tr>
          <td style="background-color: #27649E;">
            <table width="100%" border="0" cellspacing="0" cellpadding="0">
              <tbody>
                <tr>
                  <td align="left"
                    style="font-family:Verdana,sans-serif; font-size:12px; padding:0 0 0 12px; color:#ffffff;">
                    Desenvolvido por: João Victor Santos de Moraes</a>
                  </td>
                  <td style="width: 30px; height: 36px;"><a href="https://www.linkedin.com/in/jo%C3%A3o-victor-santos-de-moraes-0b6532270/"
                      target="_blank"
                      rel="noopener noreferrer"><img src="http://app.weblayer.com.br/image/linkedin_branco.png" alt="Linkedin" style="display: block; border-width: 0px; border-style: solid;" /></a>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>"""

      response_email = send_email(dest_data.dest, "Redefinição de senha", html)

      if not response_email:
         raise

      db.commit()

      return True
  
  except Exception:
    db.rollback()
    raise
