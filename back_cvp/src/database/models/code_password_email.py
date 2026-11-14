from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import DateTime

from datetime import datetime

from src.database.connection import Base


class CodePasswordEmail(Base):
    __tablename__ = "code_password_email"

    id: Mapped[int] = mapped_column(primary_key=True)

    id_user: Mapped[int] = mapped_column(nullable=False)

    role_user: Mapped[str] = mapped_column(nullable=False)

    code: Mapped[str] = mapped_column(nullable=False)

    create_in: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), 
        default=datetime.utcnow,
        nullable=False
    )