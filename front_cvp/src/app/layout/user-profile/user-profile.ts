import { Component, inject, OnInit, signal } from '@angular/core';
import { Auth, ProfileData, TypeAdminProfile, TypeDoctorProfile, TypeRecepcionistProfile } from '../../repo/auth/auth';
import { LabelDatas, DataLabel } from '../../shared/data-label/data-label';
import { HttpErrorResponse } from '@angular/common/http';
import { ProfilePerson } from '../../svg/profile-person/profile-person';
import { ValideResponseApi } from '../../services/valide-response/valide-response-api';
import { formattedCPF, formattedPhone } from '../../utils/formatted-datas';
import { translateGenderBr } from '../../utils/translate-datas';
import { getDateFormatted } from '../../utils/date-hour';
import { ConfirmButton } from '../../shared/button/confirm/confirm-button';
import { CancelButton } from '../../shared/button/cancel/cancel-button';

@Component({
  imports: [ProfilePerson, DataLabel, ConfirmButton, CancelButton],
  selector: 'app-user-profile',
  templateUrl: './user-profile.html',
})
export class UserProfile implements OnInit {
  private readonly serviceAuth = inject(Auth);
  private readonly serviceValide = inject(ValideResponseApi);

  role = signal<string>("");
  profileImage = signal<string | null>(null);

  labelDatasBase = signal<LabelDatas[]>([]);
  labelDatasAdmin = signal<LabelDatas[]>([]);
  labelDatasDoctor = signal<LabelDatas[]>([]);

  async ngOnInit(): Promise<void> {
    const accountRole: string | null = localStorage.getItem("accountRole");
    const accountImage: string | null = localStorage.getItem("accountPhoto");

    if (accountRole) this.role.set(accountRole);
    if (accountImage != 'null' && accountImage != '') this.profileImage.set(accountImage);

    const profileDatas: ProfileData | false | HttpErrorResponse = await this.serviceAuth.getProfileData();

    await this.valideProfileDatas(profileDatas)
  }

  async valideProfileDatas(profileDatas: ProfileData | false | HttpErrorResponse): Promise<void> {
    const isValid = await this.serviceValide.valideResponse(profileDatas, "Busca de Dados do Perfil");

    if (!(profileDatas instanceof HttpErrorResponse) && profileDatas !== false && isValid) {
      switch (profileDatas.role) {
        case 'admin': this.formattedAdminDatas(profileDatas); break;
        case 'doctor': this.formattedDoctorDatas(profileDatas); break;
        case 'recepcionist': this.formattedRecepcionistDatas(profileDatas); break;
        default: break;
      }
    }
  }

  formattedDoctorDatas(doctor: TypeDoctorProfile): void {
    const address: string = `${doctor.employee.address.street}, ${doctor.employee.address.number} - ${doctor.employee.address.district} - ${doctor.employee.address.city} - ${doctor.employee.address.uf_address}`;

    const labelDatas: LabelDatas[] = [
      {
        label: 'Nome',
        value: doctor.employee.doctor.name
      },
      {
        label: 'CPF',
        value: formattedCPF(doctor.employee.doctor.cpf)
      },
      {
        label: 'Email',
        value: doctor.employee.doctor.email
      },
      {
        label: 'Telefone',
        value: formattedPhone(doctor.employee.doctor.phone)
      },
      {
        label: 'Data de Admissão',
        value: getDateFormatted(doctor.employee.doctor.admission_date)
      },
      {
        label: 'Gênero',
        value: translateGenderBr(doctor.employee.doctor.gender)
      },
      {
        label: 'Endereço',
        value: address
      }
    ]

    const doctorLabel: LabelDatas[] = [
      {
        label: 'Biografia',
        value: doctor.employee.doctor.bio ? doctor.employee.doctor.bio : 'Sem biografia registrada'
      },
      {
        label: 'Contrato',
        value: doctor.employee.doctor.contract ? doctor.employee.doctor.contract : 'Nenhum contrato vinculado'
      },
      {
        label: 'CRM',
        value: doctor.employee.doctor.crm
      },
      {
        label: 'UF CRM',
        value: doctor.employee.doctor.uf_crm
      }
    ]

    this.labelDatasBase.set(labelDatas);
    this.labelDatasDoctor.set(doctorLabel);
  }

  formattedAdminDatas(admin: TypeAdminProfile): void {
    const address: string = `${admin.employee.address.street}, ${admin.employee.address.number} - ${admin.employee.address.district} - ${admin.employee.address.city} - ${admin.employee.address.uf_address}`;

    const labelDatas: LabelDatas[] = [
      {
        label: 'Nome',
        value: admin.employee.admin.name
      },
      {
        label: 'CPF',
        value: formattedCPF(admin.employee.admin.cpf)
      },
      {
        label: 'Email',
        value: admin.employee.admin.email
      },
      {
        label: 'Telefone',
        value: formattedPhone(admin.employee.admin.phone)
      },
      {
        label: 'Data de Admissão',
        value: getDateFormatted(admin.employee.admin.admission_date)
      },
      {
        label: 'Gênero',
        value: translateGenderBr(admin.employee.admin.gender)
      },
      {
        label: 'Endereço',
        value: address
      }
    ]

    const adminLabel: LabelDatas[] = [
      {
        label: 'Super Admin',
        value: admin.employee.admin.primary_admin ? 'Sim' : 'Não'
      }
    ]

    this.labelDatasBase.set(labelDatas);
    this.labelDatasAdmin.set(adminLabel);
  }

  formattedRecepcionistDatas(recepcionist: TypeRecepcionistProfile): void {
    const address: string = `${recepcionist.employee.address.street}, ${recepcionist.employee.address.number} - ${recepcionist} - ${recepcionist.employee.address.city} - ${recepcionist.employee.address.uf_address}`;

    const labelDatas: LabelDatas[] = [
      {
        label: 'Nome',
        value: recepcionist.employee.recepcionist.name
      },
      {
        label: 'CPF',
        value: formattedCPF(recepcionist.employee.recepcionist.cpf)
      },
      {
        label: 'Email',
        value: recepcionist.employee.recepcionist.email
      },
      {
        label: 'Telefone',
        value: formattedPhone(recepcionist.employee.recepcionist.phone)
      },
      {
        label: 'Data de Admissão',
        value: getDateFormatted(recepcionist.employee.recepcionist.admission_date)
      },
      {
        label: 'Gênero',
        value: translateGenderBr(recepcionist.employee.recepcionist.gender)
      },
      {
        label: 'Endereço',
        value: address
      }
    ]

    this.labelDatasBase.set(labelDatas);
  }
}
