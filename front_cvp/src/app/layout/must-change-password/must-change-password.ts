import { Component, inject, output, signal } from '@angular/core';
import { ConfirmButton } from '../../shared/button/confirm/confirm-button';
import { CancelButton } from '../../shared/button/cancel/cancel-button';
import { Router } from '@angular/router';
import { ValideResponseApi } from '../../services/valide-response/valide-response-api';
import { Auth } from '../../repo/auth/auth';

@Component({
  imports: [ConfirmButton, CancelButton],
  selector: 'app-must-change-password',
  templateUrl: './must-change-password.html',
})
export class MustChangePassword {
  setVisibleModal = output<boolean>();
  private readonly router = inject(Router);
  private readonly serviceAuth = inject(Auth);
  private serviceValide = inject(ValideResponseApi);

  isChoiceModalOpen = signal<boolean>(true);

  changePassword(): void {
    localStorage.setItem("mustChangePassword", "false");
    this.setVisibleModal.emit(false);

    this.router.navigate(['/profile/user_profile']);
  }

  async closeModalPassword(): Promise<void> {
    localStorage.setItem("mustChangePassword", "false");

    const changePass = await this.modifyStatusPass();

    if (!changePass) return;

    this.isChoiceModalOpen.set(false);

    setTimeout(() => {
      this.setVisibleModal.emit(false);
    }, 3000)
  }

  async modifyStatusPass(): Promise<boolean> {
    const response = await this.serviceAuth.modifyMustChangePassword();

    const isValid: boolean = await this.serviceValide.valideResponse(response, "Redefinir senha");

    return isValid;
  }
}
