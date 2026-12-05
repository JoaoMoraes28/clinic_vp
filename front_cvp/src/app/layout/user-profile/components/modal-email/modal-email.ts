import { Component, input, output } from '@angular/core';
import { CancelButton } from '../../../../shared/button/cancel/cancel-button';
import { ConfirmButton } from '../../../../shared/button/confirm/confirm-button';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { OutputLoading } from '../../../loading-response/components/output-loading/output-loading';

@Component({
  imports: [CancelButton, ConfirmButton, ReactiveFormsModule, OutputLoading],
  selector: 'app-modal-email',
  templateUrl: './modal-email.html'
})
export class ModalEmail {
  profileForm = input.required<FormGroup>();
  controleName = input.required<string>();
  isLoading = input.required<boolean>();
  submit = output<void>()
  changeModal = output<void>();

  changeModalEmailCode(): void {
    this.changeModal.emit();
  }

  async sendEmailCode(): Promise<void> {
    this.submit.emit();
  }

}
