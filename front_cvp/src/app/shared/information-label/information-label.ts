import { Component, input } from '@angular/core';

export interface DataInformationLabel {
  label: string;
  value: string | number | Date|  null;
}

@Component({
  imports: [],
  selector: 'app-information-label',
  templateUrl: './information-label.html',
})
export class InformationLabel {
  datas = input.required<DataInformationLabel>();
}
