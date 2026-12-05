import { Component, ElementRef, inject, OnInit, Renderer2, signal, viewChild } from '@angular/core';
import { ProfilePerson } from '../../../svg/profile-person/profile-person';
import { InputDefault, Input } from '../../../shared/input/input';
import { FormBuilder, Validators, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
import { ConfirmButton } from '../../../shared/button/confirm/confirm-button';
import { FieldsetList, FullDatasList } from '../../../shared/fieldset-list/fieldset-list';
import { Cep } from '../../../repo/cep/cep';
import { Patient, PatientRegister } from '../../../repo/patient/patient';
import { Uf } from '../../../repo/uf/uf';
import { translateBloodTypeEn, translateCivilStateEn, translateGenderEn } from '../../../utils/translate-datas';
import { Cloudinary } from '../../../repo/cloudinary/cloudinary';
import { ModalResponse } from '../../../services/modal-response/modal-response';
import { desactiveScroll } from '../../../utils/renderer-document';
import { LoadingMessage } from '../../../services/loading-message/loading-message';
import { ValideResponseApi } from '../../../services/valide-response/valide-response-api';
import { Close } from '../../../svg/close/close';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { translateBloodTypeBr, translateCivilStateBr, translateGenderBr } from '../../../utils/translate-datas';

@Component({
  imports: [ProfilePerson, Input, ɵInternalFormsSharedModule, ReactiveFormsModule, ConfirmButton, FieldsetList, Close],
  selector: 'app-register-patient',
  templateUrl: './register-patient.html'
})
export class RegisterPatient implements OnInit {
  formBuilder = inject(FormBuilder);
  private readonly render = inject(Renderer2);
  private readonly router = inject(Router);
  private readonly activateRouter = inject(ActivatedRoute);
  private serviceCep = inject(Cep);
  private serviceUf = inject(Uf);
  private servicePatient = inject(Patient);
  private serviceCloudinary = inject(Cloudinary);
  private readonly serviceModalResponse = inject(ModalResponse);
  private readonly loadingModal = inject(LoadingMessage);
  private readonly serviceValidate = inject(ValideResponseApi);

  private imgProfile = viewChild<ElementRef>('profileImg');

  isSubmitted = signal<boolean>(false);
  changeImgProfileView = signal<boolean>(true);
  idPatientParams = signal<number | null>(null);
  editButtonVisibility = signal<boolean>(false);

  private imgFile: File | null = null;

  ufs: Uf[] = [];

  profileForm = this.formBuilder.group({
    name: ['', [Validators.required, Validators.maxLength(255)]],
    cpf: ['', Validators.required],
    civilState: ['', Validators.required],
    gender: ['', Validators.required],
    profession: [''],
    email: [''],
    phone: ['', Validators.required],
    emergencyPhone: [''],
    weight: [''],
    height: [''],
    bornDate: ['', Validators.required],
    bloodType: [''],
    cep: ['', Validators.required],
    city: ['', Validators.required],
    uf: ['', Validators.required],
    district: ['', Validators.required],
    street: ['', Validators.required],
    number: ['', Validators.required],
    observations: ['']
  });

  inputsDatas: InputDefault[] = [
    {
      id: 'name',
      type: 'text',
      label: 'Nome',
      placeholder: 'Paciente',
      validField: this.profileForm.controls.name.valid,
      errorMessage: 'Campo obrigatório',
      showArrow: false,
      readonly: false,
      mandatory: true,
      visibleList: signal(false)
    },
    {
      id: 'cpf',
      type: 'text',
      label: 'CPF',
      placeholder: '123.456.789.10',
      validField: this.profileForm.controls.cpf.valid,
      errorMessage: 'Campo obrigatório',
      showArrow: false,
      readonly: false,
      mandatory: true,
      visibleList: signal(false)
    },
    {
      id: 'civilState',
      type: 'select',
      label: 'Estado Civil',
      placeholder: 'Clique para selecionar',
      validField: this.profileForm.controls.civilState.valid,
      errorMessage: 'Campo obrigatório',
      showArrow: true,
      readonly: true,
      mandatory: true,
      visibleList: signal(false)
    },
    {
      id: 'gender',
      type: 'select',
      label: 'Gênero',
      placeholder: 'Clique para selecionar',
      validField: this.profileForm.controls.gender.valid,
      errorMessage: 'Campo obrigatório',
      showArrow: true,
      readonly: true,
      mandatory: true,
      visibleList: signal(false)
    },
    {
      id: 'profession',
      type: 'text',
      label: 'Profissão',
      placeholder: 'Professor, Diarista, Caminhoneiro...',
      validField: this.profileForm.controls.profession.valid,
      errorMessage: 'Campo obrigatório',
      showArrow: false,
      readonly: false,
      mandatory: false,
      visibleList: signal(false)
    },
    {
      id: 'email',
      type: 'email',
      label: 'Email',
      placeholder: 'usuarioa@email.com',
      validField: this.profileForm.controls.email.valid,
      errorMessage: 'Campo obrigatório',
      showArrow: false,
      readonly: false,
      mandatory: false,
      visibleList: signal(false)
    },
    {
      id: 'phone',
      type: 'text',
      label: 'Telefone',
      placeholder: '(11) 91234-5678',
      validField: this.profileForm.controls.phone.valid,
      errorMessage: 'Campo obrigatório',
      showArrow: false,
      readonly: false,
      mandatory: true,
      visibleList: signal(false)
    },
    {
      id: 'emergencyPhone',
      type: 'text',
      label: 'Telefone emergência',
      placeholder: '(11) 91234-5678',
      validField: this.profileForm.controls.emergencyPhone.valid,
      errorMessage: 'Campo obrigatório',
      showArrow: false,
      readonly: false,
      mandatory: false,
      visibleList: signal(false)
    },
    {
      id: 'weight',
      type: 'number',
      label: 'Peso',
      placeholder: '71.5 (Kg)',
      validField: this.profileForm.controls.weight.valid,
      errorMessage: 'Campo obrigatório',
      showArrow: false,
      readonly: false,
      mandatory: false,
      visibleList: signal(false)
    },
    {
      id: 'height',
      type: 'number',
      label: 'Altura',
      placeholder: '175 (centímetros)',
      validField: this.profileForm.controls.height.valid,
      errorMessage: 'Campo obrigatório',
      showArrow: false,
      readonly: false,
      mandatory: false,
      visibleList: signal(false)
    },
    {
      id: 'bornDate',
      type: 'date',
      label: 'Data de nascimento',
      placeholder: '30/09/1998',
      validField: this.profileForm.controls.bornDate.valid,
      errorMessage: 'Campo obrigatório',
      showArrow: false,
      readonly: false,
      mandatory: true,
      visibleList: signal(false)
    },
    {
      id: 'bloodType',
      type: 'select',
      label: 'Tipo sanguíneo',
      placeholder: 'Clique para selecionar',
      validField: this.profileForm.controls.bloodType.valid,
      errorMessage: 'Campo obrigatório',
      showArrow: true,
      readonly: true,
      mandatory: false,
      visibleList: signal(false)
    },
    {
      id: 'cep',
      type: 'text',
      label: 'CEP',
      placeholder: '00000-000',
      validField: this.profileForm.controls.cep.valid,
      errorMessage: 'Campo obrigatório',
      showArrow: false,
      readonly: false,
      mandatory: true,
      visibleList: signal(false)
    },
    {
      id: 'city',
      type: 'text',
      label: 'Cidade',
      placeholder: 'Baruei',
      validField: this.profileForm.controls.city.valid,
      errorMessage: 'Campo obrigatório',
      showArrow: false,
      readonly: true,
      mandatory: true,
      visibleList: signal(false)
    },
    {
      id: 'uf',
      type: 'text',
      label: 'UF',
      placeholder: 'SP',
      validField: this.profileForm.controls.uf.valid,
      errorMessage: 'Campo obrigatório',
      showArrow: false,
      readonly: true,
      mandatory: true,
      visibleList: signal(false)
    },
    {
      id: 'district',
      type: 'text',
      label: 'Bairro',
      placeholder: 'Jardim das Palmas',
      validField: this.profileForm.controls.district.valid,
      errorMessage: 'Campo obrigatório',
      showArrow: false,
      readonly: true,
      mandatory: true,
      visibleList: signal(false)
    },
    {
      id: 'street',
      type: 'text',
      label: 'Rua',
      placeholder: 'Rua Parque das Flores',
      validField: this.profileForm.controls.street.valid,
      errorMessage: 'Campo obrigatório',
      showArrow: false,
      readonly: true,
      mandatory: true,
      visibleList: signal(false)
    },
    {
      id: 'number',
      type: 'text',
      label: 'Número',
      placeholder: '167',
      validField: this.profileForm.controls.number.valid,
      errorMessage: 'Campo obrigatório',
      showArrow: false,
      readonly: false,
      mandatory: true,
      visibleList: signal(false)
    }
  ];

  civilState: FullDatasList = {
    emptyMessage: "Sem estados civils para exibir.",
    dataList: [
      {
        id: 1,
        value: "Solteiro(a)"
      },
      {
        id: 2,
        value: "Casado(a)"
      },
      {
        id: 3,
        value: "Divorciado(a)"
      },
      {
        id: 4,
        value: "Viúvo(a)"
      },
      {
        id: 5,
        value: "Separado(a)"
      }
    ]
  };

  gender: FullDatasList = {
    emptyMessage: "Sem gêneros para exibir.",
    dataList: [
      {
        id: 1,
        value: 'Masculino'
      },
      {
        id: 2,
        value: 'Feminino'
      }
    ]
  }

  bloodType: FullDatasList = {
    emptyMessage: "Sem tipos sanguíneos para exibir",
    dataList: [
      { id: 1, value: 'A+' },
      { id: 2, value: 'A-' },
      { id: 3, value: 'B+' },
      { id: 4, value: 'B-' },
      { id: 5, value: 'AB+' },
      { id: 6, value: 'AB-' },
      { id: 7, value: 'O+' },
      { id: 8, value: 'O-' }
    ]
  }

  closeModalRegisterPatient(): void {
    this.router.navigate(['/recepcionist/patients/false']);
  }

  closeOnClickModalOptionsSelect(e: Event) {
    const element = e.target as HTMLElement;

    if (element.id == 'civilState') {
      this.inputsDatas[3].visibleList.set(false);
      this.inputsDatas[11].visibleList.set(false);
      return;

    } else if (element.id == 'gender') {
      this.inputsDatas[2].visibleList.set(false);
      this.inputsDatas[11].visibleList.set(false);
      return;

    } else if (element.id == 'bloodType') {
      this.inputsDatas[2].visibleList.set(false);
      this.inputsDatas[3].visibleList.set(false);
      return;

    }

    this.inputsDatas[2].visibleList.set(false);
    this.inputsDatas[3].visibleList.set(false);
    this.inputsDatas[11].visibleList.set(false);

  }

  openModalChoice(id: string) {
    const formField: InputDefault[] = this.inputsDatas.filter(it => it.id == id);
    formField[0].visibleList.set(!formField[0].visibleList())
  }

  changeImgProfile(e: HTMLInputElement) {
    if (e.files != null) {
      const blob = URL.createObjectURL(e.files[0]);

      if (this.imgProfile() != null) {
        const img: HTMLImageElement = this.imgProfile()?.nativeElement;
        img.src = blob;
        this.imgFile = e.files[0];
        this.changeImgProfileView.set(false);
      }
    }
  }

  cleanImgFile(): void {
    this.imgFile = null;
    this.changeImgProfileView.set(true);
  }

  async onSubmit(edit: boolean) {
    this.isSubmitted.set(true);

    if (!this.profileForm.valid) {
      return;

    } else {
      this.isSubmitted.set(false);
      this.loadingModal.setModalLoadingOpening(true);

      let urlProfileImg = null;

      if (this.imgFile != null) urlProfileImg = await this.serviceCloudinary.getUrlImgProfile(this.imgFile);

      const imgProfile: HTMLImageElement = this.imgProfile()?.nativeElement;

      if (imgProfile.src != null || imgProfile.src != '') urlProfileImg = imgProfile.src;

      const onlyNumbers = (valor: string | null | undefined): string | null => {
        if (!valor) return null;
        return valor.replace(/\D/g, '');
      };

      const formValues = this.profileForm.value;

      const ufId: Uf[] = this.ufs.filter(it => it.abbreviation.includes(formValues.uf!));

      const patientDatas: PatientRegister = {
        patient: {
          name: formValues.name!,
          professional: formValues.profession || null,
          cpf: onlyNumbers(formValues.cpf)!,
          gender: translateGenderEn(formValues.gender!),
          phone: onlyNumbers(formValues.phone)!,
          email: formValues.email || null,
          civil_state: translateCivilStateEn(formValues.civilState!),
          photo: urlProfileImg,
          blood_type: translateBloodTypeEn(formValues.bloodType!) || null,
          weight: formValues.weight ? Number(formValues.weight) : null,
          height: formValues.height ? Number(formValues.height) : null,
          born_date: formValues.bornDate!,
          phone_emergency: onlyNumbers(formValues.emergencyPhone),
          notes: formValues.observations || null
        },
        address: {
          city: formValues.city!,
          district: formValues.district!,
          street: formValues.street!,
          number: formValues.number!,
          cep: onlyNumbers(formValues.cep)!,
          uf_id: ufId[0].id
        }
      };

      if (edit)
        this.putPatient(patientDatas);
      else
        this.postPatient(patientDatas);

    }
  }

  private async postPatient(patient: PatientRegister): Promise<void> {
    const response = await this.servicePatient.postPatient(patient);

    this.loadingModal.setModalLoadingOpening(false);

    const isValid = await this.serviceValidate.valideResponse(response, "Cadastro de Paciente");

    if (isValid) {
      this.serviceModalResponse.constructorModalResponse(true, "Cadastro de Paciente", "Paciente cadastrado com sucesso", "Concluir", "recepcionist/patients/false");
      desactiveScroll(false, this.render);
    }
  }

  private async putPatient(patient: PatientRegister): Promise<void> {
    if (!this.idPatientParams())
      return;
     
    const response = await this.servicePatient.editPatient(patient, this.idPatientParams()!)

    this.loadingModal.setModalLoadingOpening(false);

    const isValid: boolean = await this.serviceValidate.valideResponse(response, "Editar Paciente");

    if (isValid) {
      this.serviceModalResponse.constructorModalResponse(true, "Editar Paciente", "Dados atualizados com sucesso", "Concluir", "recepcionist/patients/false");
      desactiveScroll(false, this.render);
    }
  }

  getCep(cep: string) {
    let cepFormated = cep.replace('-', '');

    if (cepFormated.length == 8) {
      this.serviceCep.getAddressByCep(cepFormated).subscribe({
        next: (value) => {
          this.profileForm.controls.city.setValue(value.localidade);
          this.profileForm.controls.uf.setValue(value.uf);
          this.profileForm.controls.district.setValue(value.bairro);
          this.profileForm.controls.street.setValue(value.logradouro);
        }
      });

    } else {
      this.profileForm.controls.city.setValue('');
      this.profileForm.controls.uf.setValue('');
      this.profileForm.controls.district.setValue('');
      this.profileForm.controls.street.setValue('');
    }

    return;
  }

  private formattedPhone(val: string): string {
    const digits = val.replace(/\D/g, '').slice(0, 11);

    if (digits.length <= 2) {
      return digits.length > 0 ? `(${digits}` : digits;
    } else if (digits.length <= 6) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    } else if (digits.length <= 10) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    } else {
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
    }
  }

  async ngOnInit(): Promise<void> {
    desactiveScroll(true, this.render);

    this.profileForm.get('cpf')?.valueChanges.subscribe(value => {
      if (!value) return;

      const numericValue = value.replace(/\D/g, '').slice(0, 11);
      let formatted = numericValue;

      if (numericValue.length > 9) {
        formatted = numericValue.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
      } else if (numericValue.length > 6) {
        formatted = numericValue.replace(/(\d{3})(\d{3})(\d+)/, '$1.$2.$3');
      } else if (numericValue.length > 3) {
        formatted = numericValue.replace(/(\d{3})(\d+)/, '$1.$2');
      }

      this.profileForm.get('cpf')?.setValue(formatted, { emitEvent: false });

    })

    this.profileForm.get('cep')?.valueChanges.subscribe(value => {
      if (!value) return;

      let numbers = value.replace(/\D/g, '');
      let cepFormated = '';

      if (numbers.length === 0) {
        cepFormated = '';
      }
      else if (numbers.length <= 5) {
        cepFormated = numbers;
      }
      else {
        let part1 = numbers.substring(0, 5);
        let part2 = numbers.substring(5, 8);

        cepFormated = part1 + '-' + part2;
      }

      this.profileForm.get('cep')?.setValue(cepFormated, { emitEvent: false });
    })

    this.profileForm.get('phone')?.valueChanges.subscribe(value => {
      if (!value) return;

      const formatted = this.formattedPhone(value);

      this.profileForm.get('phone')?.setValue(formatted, { emitEvent: false });

    })

    this.profileForm.get('emergencyPhone')?.valueChanges.subscribe(value => {
      if (!value) return;

      const formatted = this.formattedPhone(value);

      this.profileForm.get('emergencyPhone')?.setValue(formatted, { emitEvent: false });

    })

    await this.getUfs();

    this.activateRouter.paramMap.subscribe((params) => {
      const routeId = params.get('id_patient');

      if (routeId) {
        this.fillDatasPatientEdit(routeId);

        this.editButtonVisibility.set(true);
      }
    })
  }

  async fillDatasPatientEdit(id: number | string): Promise<void> {
    if (!Number(id)) {
      this.serviceModalResponse.constructorModalResponse(true, "Edição de paciente", "ID inválido", "Registrar paciente", "recepcionist/register_patient");
      
      return;
    }

    const patient = await this.servicePatient.getPatient(Number(id))

    this.idPatientParams.set(Number(id));

    if (!patient || patient instanceof HttpErrorResponse) {
      this.serviceModalResponse.constructorModalResponse(true, "Edição de paciente", "Paciente não encontrado", "Registrar paciente", "recepcionist/register_patient");

      return;
    }

    const patientData = patient.patient;
    const patientAddress = patient.address;

    if (patientData.photo != null && patientData.photo != "") {
      const img: HTMLImageElement = this.imgProfile()?.nativeElement;

      img.src = patientData.photo;

      this.changeImgProfileView.set(false);
    }

    this.profileForm.setValue({
      name: patientData.name,
      cpf: patientData.cpf,
      civilState: translateCivilStateBr(patientData.civil_state),
      gender: translateGenderBr(patientData.gender),
      profession: patientData.professional,
      email: patientData.email,
      phone: patientData.phone,
      emergencyPhone: patientData.phone_emergency,
      height: patientData.height ? patientData.height.toString() : null,
      weight: patientData.weight ? patientData.weight.toString() : null,
      bornDate: patientData.born_date,
      bloodType: translateBloodTypeBr(patientData.blood_type),
      cep: patientAddress.cep,
      city: patientAddress.city,
      uf: patientAddress.uf_address,
      district: patientAddress.district,
      street: patientAddress.street,
      number: patientAddress.number,
      observations: patientData.notes
    })
  }

  async getUfs(): Promise<void> {
    const responseUf = await this.serviceUf.getUf();

    if (Array.isArray(responseUf)) {
      this.ufs = responseUf;
      return;
    }

    desactiveScroll(false, this.render);
    await this.serviceValidate.valideResponse(responseUf, "Busca de UF");
  }

}
