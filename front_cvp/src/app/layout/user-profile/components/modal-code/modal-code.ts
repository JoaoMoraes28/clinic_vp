import { Component, input, output } from '@angular/core';
import { CancelButton } from '../../../../shared/button/cancel/cancel-button';
import { ConfirmButton } from '../../../../shared/button/confirm/confirm-button';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { OutputLoading } from '../../../loading-response/components/output-loading/output-loading';

@Component({
  imports: [CancelButton, ConfirmButton, ReactiveFormsModule, OutputLoading],
  selector: 'app-modal-code',
  templateUrl: './modal-code.html',
})
export class ModalCode {
  profileFormCode = input.required<FormGroup>();
  emailUser = input.required<string | null>();
  isLoading = input.required<boolean>();
  invalidCodeVisible = input.required<boolean>()
  submit = output<void>();
  changeModal = output<void>();

  changeModalSetCode(): void {
    this.changeModal.emit();
  }

  async verifyCode(): Promise<void> {
    this.submit.emit();
  }

}
