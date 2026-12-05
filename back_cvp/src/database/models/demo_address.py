from sqlalchemy import String, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from typing import TYPE_CHECKING

from src.database.connection import Base

if TYPE_CHECKING:
    from .demo import Demo
    from .uf import UF

class DemoAddress(Base):
    __tablename__ = "demo_address"

    id: Mapped[int] = mapped_column(
        primary_key=True
    )

    demo_id: Mapped[int] = mapped_column(
        ForeignKey("demo.id"),
        nullable=False
    )

    uf_id: Mapped[int] = mapped_column(
        ForeignKey("uf.id"),
        nullable=False
    )

    city: Mapped[str] = mapped_column(
        String(150),
        nullable=False
    )

    district: Mapped[str] = mapped_column(
        String(150),
        nullable=False
    )

    street: Mapped[str] = mapped_column(
        String(150),
        nullable=False
    )

    number: Mapped[str] = mapped_column(
        String(10),
        nullable=False
    )

    cep: Mapped[str] = mapped_column(
        String(8),
        nullable=False
    )

    demo: Mapped["Demo"] = relationship(
        back_populates="demo_address"
    )

    uf: Mapped["UF"] = relationship(
        back_populates="demo_address"
    )