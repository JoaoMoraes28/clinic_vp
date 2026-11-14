import smtplib
from email.message import EmailMessage
from ..security.config import settings

async def send_email(dest: str, subject: str, body_html: str):
    message = EmailMessage()

    message["Subject"] = subject
    message["From"] = settings.smtp_user
    message["To"] = dest
    message.set_content("Seu leitor de email não suporta HTML", subtype="plain")
    message.add_alternative(body_html, subtype="html")

    try:
        with smtplib.SMTP(settings.smtp_host) as server:
            server.starttls()
            server.login(settings.smtp_user, settings.smtp_pass)
            server.send_message(message)
        return True
    except Exception:
        return False