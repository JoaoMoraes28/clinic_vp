import { Component, inject, OnInit, signal } from '@angular/core';
import { NavBarIcon } from './components/nav-bar-icon/nav-bar-icon';
import { NavBarIconData, Navigation } from '../../services/navigation/navigation';
import { ProfilePerson } from '../../svg/profile-person/profile-person';
import { Router } from '@angular/router';
import { LocalStorage } from '../../services/storage/local-storage';

@Component({
  imports: [NavBarIcon],
  selector: 'app-side-bar',
  templateUrl: './side-bar.html',
})
export class SideBar implements OnInit {
  private navigation = inject(Navigation);
  private router = inject(Router);
  accountName = signal<string>("Usuário");
  accountPhoto = signal<string | null>(null);
  private readonly serviceStorage = inject(LocalStorage);

  navBarIcons: NavBarIconData[] = this.navigation.getIconsNavBar();

  setIconClick(icon: string): void {
    this.navigation.setActiveIcon(icon);
  }

  ngOnInit(): void {
    const name: string | null = this.serviceStorage.getAccountName();
    const imageProfile: string | null = this.serviceStorage.getAccountPhoto();

    if (imageProfile != 'null' && imageProfile != '') this.accountPhoto.set(imageProfile);

    if (name) {
      const formattedName = name.split(' ');

      switch (formattedName.length) {
        case (1): this.accountName.set(formattedName[0]); break;
        default: this.accountName.set(`${formattedName[0]} ${formattedName[1]}`);
      }
    };
  }
}
