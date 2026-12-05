from sqlalchemy.orm import Session

from src.database.models.demo import Demo
from src.database.models.views.demo_data import DemoData


def select_demo_id(db: Session, id: int):
    return db.query(DemoData).filter(DemoData.id == id).first()