import { Component, inject, output, signal } from '@angular/core';
import { ConfirmButton } from '../../shared/button/confirm/confirm-button';
import { CancelButton } from '../../shared/button/cancel/cancel-button';
import { Router } from '@angular/router';

@Component({
  imports: [ConfirmButton, CancelButton],
  selector: 'app-must-change-password',
  templateUrl: './must-change-password.html',
})
export class MustChangePassword {
  setVisibleModal = output<boolean>();
  private readonly router = inject(Router);

  isChoiceModalOpen = signal<boolean>(true);

  changePassword(): void {
    localStorage.setItem("mustChangePassword", "false");
    this.setVisibleModal.emit(false);

    this.router.navigate(['/profile/user_profile']);
  }

  closeModalPassword(): void {
    localStorage.setItem("mustChangePassword", "false");
    this.isChoiceModalOpen.set(false);

    setTimeout(() => {
      this.setVisibleModal.emit(false);
    }, 3000)
  }
}
