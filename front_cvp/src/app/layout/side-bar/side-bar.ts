import { Component, inject, OnInit, signal } from '@angular/core';
import { NavBarIcon } from './components/nav-bar-icon/nav-bar-icon';
import { NavBarIconData, Navigation } from '../../services/navigation/navigation';
import { ProfilePerson } from '../../svg/profile-person/profile-person';
import { Router } from '@angular/router';

@Component({
  imports: [NavBarIcon, ProfilePerson],
  selector: 'app-side-bar',
  templateUrl: './side-bar.html',
})
export class SideBar implements OnInit {
  private navigation = inject(Navigation);
  private router = inject(Router);
  accountName = signal<string>("Usuário");
  accountPhoto = signal<string | null>(null);

  navBarIcons: NavBarIconData[] = this.navigation.getIconsNavBar();

  setIconClick(icon: string): void {
    this.navigation.setActiveIcon(icon);
  }

  redirectUserProfile(): void {
    this.router.navigate(['/profile/user_profile']);
  }

  ngOnInit(): void {
    const name: string | null = localStorage.getItem("accountName");
    const imageProfile: string | null = localStorage.getItem("accountPhoto");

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
