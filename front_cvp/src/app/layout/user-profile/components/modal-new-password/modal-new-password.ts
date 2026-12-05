import { Component, input, output } from '@angular/core';
import { ConfirmButton } from '../../../../shared/button/confirm/confirm-button';
import { CancelButton } from '../../../../shared/button/cancel/cancel-button';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { OutputLoading } from '../../../loading-response/components/output-loading/output-loading';

@Component({
  imports: [ConfirmButton, CancelButton, ReactiveFormsModule, OutputLoading],
  selector: 'app-modal-new-password',
  templateUrl: './modal-new-password.html',
})
export class ModalNewPassword {
  outModal = output<void>();
  emitPassword = output<void>();
  profileForm = input.required<FormGroup>();
  isLoading = input.required<boolean>();
  isInvalidPass = input.required<boolean>();

  closeModalChangePassword(): void {
    this.outModal.emit();
  }

  async changePassword(): Promise<void> {
    this.emitPassword.emit();
  }
}
