import { Component, inject, OnInit, signal } from '@angular/core';
import { ProfilePerson } from '../../svg/profile-person/profile-person';
import { TitlePage } from '../../services/title-page/title-page';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { LocalStorage } from '../../services/storage/local-storage';

@Component({
  imports: [ProfilePerson],
  selector: 'app-header',
  templateUrl: './header.html',
})
export class Header implements OnInit {
  private readonly serviceTitle = inject(TitlePage);
  private readonly router = inject(Router);
  private readonly localStorage = inject(LocalStorage);

  readonly title = toSignal(this.serviceTitle.getTitlePage(), { initialValue: "" });
  name = signal<string>("");

  redirectUserProfile(): void {
    this.router.navigate(['/profile/user_profile']);
  }

  ngOnInit(): void {
    if (this.localStorage.getAccountName() != null)
      this.name.set(this.localStorage.getAccountName()!);
    else
      this.name.set("Visitante")
  }
}
