import { Component, inject, OnInit, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { SideBar } from '../side-bar/side-bar';
import { NavBarMobile } from '../nav-bar-mobile/nav-bar-mobile';
import { ResponseMessage } from '../response-message/response-message';
import { LoadingResponse } from '../loading-response/loading-response/loading-response';
import { filter } from 'rxjs';
import { Navigation } from '../../services/navigation/navigation';
import { MustChangePassword } from '../must-change-password/must-change-password';
import { LocalStorage } from '../../services/storage/local-storage';
import { Header } from '../header/header';
import { TitlePage } from '../../services/title-page/title-page';

@Component({
  imports: [RouterOutlet, SideBar, NavBarMobile, ResponseMessage, LoadingResponse, MustChangePassword, Header],
  selector: 'app-main-layout',
  templateUrl: './main-layout.html',
})
export class MainLayout implements OnInit {
  private readonly serviceNavigationIcons = inject(Navigation);
  private readonly serviceTitlePage = inject(TitlePage);
  private readonly router = inject(Router);
  private readonly serviceStorage = inject(LocalStorage);

  mustChangePassword = signal<string>("false");

  closeChangePasswordAnswer(): void {
    this.mustChangePassword.set("false");
  }

  ngOnInit(): void {
    this.serviceNavigationIcons.setActiveIcon(this.router.url);
    this.serviceTitlePage.setTitlePage(this.router.url);

    const changePassword = this.serviceStorage.getAccountChangePassword();
    if (changePassword) this.mustChangePassword.set(changePassword);

    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.serviceNavigationIcons.setActiveIcon(event.urlAfterRedirects);
      this.serviceTitlePage.setTitlePage(event.urlAfterRedirects);
    }
    )

  }
}
