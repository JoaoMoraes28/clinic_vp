import { Component, output } from '@angular/core';
import { ConfirmButton } from '../../../../shared/button/confirm/confirm-button';
import { CancelButton } from '../../../../shared/button/cancel/cancel-button';

@Component({
  imports: [ConfirmButton, CancelButton],
  selector: 'app-modal-logout',
  templateUrl: './modal-logout.html',
})
export class ModalLogout {
  changeModal = output<void>();
  logout = output<void>();

  logoutClick(): void {
    this.logout.emit();
  }

  changeModalLogout(): void {
    this.changeModal.emit()
  }
}
