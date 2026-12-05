import { Component, inject, OnInit, Renderer2, signal } from '@angular/core';
import { Auth, ChangePassword, ProfileData, TypeAdminProfile, TypeDemoProfile, TypeDoctorProfile, TypeRecepcionistProfile } from '../../repo/auth/auth';
import { LabelDatas, DataLabel } from '../../shared/data-label/data-label';
import { HttpErrorResponse } from '@angular/common/http';
import { ProfilePerson } from '../../svg/profile-person/profile-person';
import { ValideResponseApi } from '../../services/valide-response/valide-response-api';
import { formattedCPF, formattedPhone } from '../../utils/formatted-datas';
import { translateGenderBr } from '../../utils/translate-datas';
import { getDateFormatted } from '../../utils/date-hour';
import { ConfirmButton } from '../../shared/button/confirm/confirm-button';
import { CancelButton } from '../../shared/button/cancel/cancel-button';
import { Router } from '@angular/router';
import { Email, SendEmail, VerifyCode } from '../../repo/email/email';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LocalStorage } from '../../services/storage/local-storage';
import { ModalLogout } from './components/modal-logout/modal-logout';
import { ModalEmail } from './components/modal-email/modal-email';
import { ModalCode } from './components/modal-code/modal-code';
import { ModalNewPassword } from './components/modal-new-password/modal-new-password';
import { desactiveScroll } from '../../utils/renderer-document';
import { ModalResponse } from '../../services/modal-response/modal-response';

@Component({
  imports: [ProfilePerson, ModalNewPassword, ModalCode, DataLabel, ConfirmButton, CancelButton, ReactiveFormsModule, ModalLogout, ModalEmail],
  selector: 'app-user-profile',
  templateUrl: './user-profile.html',
})
export class UserProfile implements OnInit {
  private readonly serviceAuth = inject(Auth);
  private readonly serviceEmail = inject(Email);
  private readonly router = inject(Router);
  private readonly serviceValide = inject(ValideResponseApi);
  private formBuilded = inject(FormBuilder);
  private renderer = inject(Renderer2);
  private readonly serviceStorage = inject(LocalStorage);
  private readonly serviceResponse = inject(ModalResponse);

  profileFormEmail = this.formBuilded.group({
    email: ['', [Validators.required, Validators.email]]
  })

  profileFormCode = this.formBuilded.group({
    code: ['', [Validators.required]]
  })

  profileFormPassword = this.formBuilded.group({
    oldPassword: ['', [Validators.required]],
    newPassword: ['', [Validators.required]]
  })

  role = signal<string>("");
  invalidCode = signal<boolean>(false);
  profileImage = signal<string | null>(null);
  isLogout = signal<boolean>(false);
  isEmailCodeOpen = signal<boolean>(false);
  isSetCodeOpen = signal<boolean>(false);
  isChangePassword = signal<boolean>(false);

  isLoadingSendEmail = signal<boolean>(false);
  isLoadingSetCode = signal<boolean>(false);
  isLoadingChangePassword = signal<boolean>(false);
  isPassInvalid = signal<boolean>(false);

  emailUser = signal<string | null>(this.serviceStorage.getAccountEmail());

  labelDatasBase = signal<LabelDatas[]>([
    {
      label: 'Nome',
      value: ""
    },
    {
      label: 'CPF',
      value: ""
    },
    {
      label: 'Email',
      value: ""
    },
    {
      label: 'Telefone',
      value: ""
    },
    {
      label: 'Data de Admissão',
      value: ""
    },
    {
      label: 'Gênero',
      value: ""
    },
    {
      label: 'Endereço',
      value: ""
    }
  ]);
  labelDatasAdmin = signal<LabelDatas[]>([
    {
      label: 'Super Admin',
      value: ""
    }
  ]);
  labelDatasDoctor = signal<LabelDatas[]>([
    {
      label: 'Biografia',
      value: ""
    },
    {
      label: 'Contrato',
      value: ""
    },
    {
      label: 'CRM',
      value: ""
    },
    {
      label: 'UF CRM',
      value: ""
    }
  ]);

  async ngOnInit(): Promise<void> {
    const accountRole: string | null = this.serviceStorage.getAccountRole();
    const accountImage: string | null = this.serviceStorage.getAccountPhoto();

    if (accountRole) this.role.set(accountRole);
    if (accountImage != 'null' && accountImage != '') this.profileImage.set(accountImage);

    const profileDatas: ProfileData | false | HttpErrorResponse = await this.serviceAuth.getProfileData();

    await this.valideProfileDatas(profileDatas)

    this.profileFormEmail.get('email')?.setValue(this.emailUser());
  }

  async valideProfileDatas(profileDatas: ProfileData | false | HttpErrorResponse): Promise<void> {
    const isValid = await this.serviceValide.valideResponse(profileDatas, "Busca de Dados do Perfil");

    if (!(profileDatas instanceof HttpErrorResponse) && profileDatas !== false && isValid) {
      switch (profileDatas.role) {
        case 'admin': this.formattedAdminDatas(profileDatas); break;
        case 'doctor': this.formattedDoctorDatas(profileDatas); break;
        case 'recepcionist': this.formattedRecepcionistDatas(profileDatas); break;
        case 'demo': this.formattedDemoDatas(profileDatas); break;
        default: break;
      }
    }
  }

  changeModalLogout(open: boolean): void {
    this.isLogout.set(open);
    if (open) {
      desactiveScroll(false, this.renderer);
    } else {
      desactiveScroll(true, this.renderer);
    }
  }

  changeModalEmailCode(open: boolean): void {
    this.isLoadingSendEmail.set(false);
    this.isEmailCodeOpen.set(open);
    if (open) {
      desactiveScroll(false, this.renderer);
    } else {
      desactiveScroll(true, this.renderer);
    }
  }

  changeModalSetCode(open: boolean): void {
    this.isLoadingSetCode.set(false);
    this.isSetCodeOpen.set(open);
    if (open) {
      desactiveScroll(false, this.renderer);
    } else {
      desactiveScroll(true, this.renderer);
    }
  }

  changeModalChangePassword(open: boolean): void {
    this.isLoadingChangePassword.set(false);
    this.isChangePassword.set(open);
    if (open) {
      desactiveScroll(false, this.renderer);
    } else {
      desactiveScroll(true, this.renderer);
    }
  }

  logout(): void {
    localStorage.clear()
    this.router.navigate(['/auth']);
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

    formattedDemoDatas(demo: TypeDemoProfile): void {
    const address: string = `${demo.employee.address.street}, ${demo.employee.address.number} - ${demo.employee.address.district} - ${demo.employee.address.city} - ${demo.employee.address.uf_address}`;

    const labelDatas: LabelDatas[] = [
      {
        label: 'Nome',
        value: demo.employee.demo.name
      },
      {
        label: 'CPF',
        value: formattedCPF(demo.employee.demo.cpf)
      },
      {
        label: 'Email',
        value: demo.employee.demo.email
      },
      {
        label: 'Telefone',
        value: formattedPhone(demo.employee.demo.phone)
      },
      {
        label: 'Data de Admissão',
        value: "N/A"
      },
      {
        label: 'Gênero',
        value: translateGenderBr(demo.employee.demo.gender)
      },
      {
        label: 'Endereço',
        value: address
      }
    ]

    this.labelDatasBase.set(labelDatas);
  }

  async sendEmailCode(): Promise<void> {
    const id = this.serviceStorage.getAccountId();
    const name = this.serviceStorage.getAccountName();
    const role = this.serviceStorage.getAccountRole();

    if (id != null && name != null && (role == 'admin' || role == 'recepcionist' || role == 'doctor') && this.profileFormEmail.valid) {
      this.isLoadingSendEmail.set(true);
      const cretentials: SendEmail = {
        id_user: Number(id),
        name: name,
        role: role,
        dest: this.profileFormEmail.get('email')?.value!
      }

      const response = await this.serviceEmail.sendEmail(cretentials);

      const isValid: boolean = await this.serviceValide.valideResponse(response, "Envio de código");

      if (isValid) this.changeModalSetCode(true);

      this.emailUser.set(this.profileFormEmail.get('email')?.value!);

      this.changeModalEmailCode(false);

      this.isLoadingSendEmail.set(false);

      return;
    }
  }

  async verifyCode(): Promise<void> {
    const id = this.serviceStorage.getAccountId();
    const name = this.serviceStorage.getAccountName();
    const role = this.serviceStorage.getAccountRole();

    if (id != null && name != null && (role == 'admin' || role == 'recepcionist' || role == 'doctor') && this.profileFormCode.valid) {
      this.isLoadingSetCode.set(true);

      const code: VerifyCode = {
        id_user: Number(id),
        code: this.profileFormCode.get('code')?.value!,
        role_user: role
      }

      const response = await this.serviceEmail.verifyCode(code);

      if (response instanceof HttpErrorResponse) {
        if (response.status == 403) {
          this.invalidCode.set(true);
          this.isLoadingSetCode.set(false);
        }

        return;
      }

      const isValid: boolean = await this.serviceValide.valideResponse(response, "Verificar código");

      if (isValid) this.changeModalChangePassword(true);

      this.changeModalSetCode(false);

      this.isLoadingSetCode.set(false);

      return;
    }
  }

  async changePassword(): Promise<void> {
    if (this.profileFormPassword.valid) {
      this.isLoadingChangePassword.set(true);
      this.isPassInvalid.set(false);

      const credentials: ChangePassword = {
        old_password: this.profileFormPassword.get('oldPassword')?.value!,
        new_password: this.profileFormPassword.get('newPassword')?.value!
      }

      const response = await this.serviceAuth.changePassword(credentials);

      if (response instanceof HttpErrorResponse) {
        if (response.status == 401) {
          this.isPassInvalid.set(true);
          this.isLoadingChangePassword.set(false);
          return;
        }
      }

      const isValid: boolean = await this.serviceValide.valideResponse(response, "Redefinir senha");

      if (isValid) this.serviceResponse.constructorModalResponse(true, "Redefinir senha", "Sua senha foi atualizada com sucesso!", "Retornar", null);

      this.changeModalChangePassword(false);

      this.isLoadingChangePassword.set(false);

      return;
    }
  }
}
