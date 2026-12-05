from sqlalchemy.orm import Mapped, mapped_column

from src.database.connection import Base


class DemoData(Base):
    __tablename__ = "demo_data"

    id: Mapped[int] = mapped_column(primary_key=True)

    name: Mapped[str] = mapped_column()

    cpf: Mapped[str] = mapped_column()

    phone: Mapped[str] = mapped_column()

    email: Mapped[str] = mapped_column()

    photo: Mapped[str | None] = mapped_column()

    gender: Mapped[str] = mapped_column()

    must_change_password: Mapped[bool] = mapped_column()

    uf_address: Mapped[str] = mapped_column()

    city: Mapped[str] = mapped_column()

    district: Mapped[str] = mapped_column()

    street: Mapped[str] = mapped_column()

    number: Mapped[str] = mapped_column()

    cep: Mapped[str] = mapped_column()
