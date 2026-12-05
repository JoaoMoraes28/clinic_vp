import { Component, inject, input, output } from '@angular/core';
import { Close } from '../../../../../svg/close/close';
import { ProfilePerson } from '../../../../../svg/profile-person/profile-person';
import { DataInformationLabel, InformationLabel } from '../../../../../shared/information-label/information-label';
import { ButtonAgendConsultation } from '../button-agend-consultation/button-agend-consultation';
import { SelectedPatientConsultation } from '../../../../../services/select-patient/selected-patient-consultation';
import { PatientPreview } from '../../../../../repo/patient/patient';
import { RouterLink } from '@angular/router';

@Component({
  imports: [Close, ProfilePerson, InformationLabel, ButtonAgendConsultation, RouterLink],
  selector: 'app-patient-datas',
  templateUrl: './patient-datas.html',
})
export class PatientDatas {
  selectedPatient = inject(SelectedPatientConsultation);
  patientDatas = input.required<DataInformationLabel[]>();
  patientPreview = input.required<PatientPreview>();
  changeIsOpening = output<void>();
  changeScheduleConsultationOpen = output<void>();

  changeModalOpening(): void {
    this.selectedPatient.setPatientSelected(null);
    this.changeIsOpening.emit();
  }

  changeScheduleConsultation(): void {
    this.changeScheduleConsultationOpen.emit();
  }
}
