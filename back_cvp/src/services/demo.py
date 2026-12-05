from sqlalchemy.orm import Session

from src.exception.exceptions import raise_not_found

from src.repositories import demo as demo_dao

from src.schemas.demo import DemoDataResponse
from src.schemas.demo import DemoResponse
from src.schemas.demo import AddressWithUfStr

from src.database.models.views.demo_data import DemoData


def get_demo_id(db: Session, id: int):
    demo = demo_dao.select_demo_id(db, id)

    if not demo:
        raise_not_found("demo", id)

    return build_demo_response(demo)

def build_demo_response(demo):
    new_JSON = DemoDataResponse(
        demo=DemoResponse(
            id=demo.id,
            name=demo.name,
            cpf=demo.cpf,
            phone=demo.phone,
            email=demo.email,
            photo=demo.photo,
            gender=demo.gender,
            must_change_password=demo.must_change_password,
        ),
        address=AddressWithUfStr(
            uf_address=demo.uf_address,
            city=demo.city,
            district=demo.district,
            street=demo.street,
            number=demo.number,
            cep=demo.cep,
        ),
    )

    return new_JSON