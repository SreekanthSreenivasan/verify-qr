import { ChangeDetectorRef, Component, OnInit, forwardRef } from '@angular/core';
import { Router } from '@angular/router';
import { PopoverController } from '@ionic/angular';
import { themeEnum, themesValues } from 'src/app/models/Theme';
import { JwtService } from 'src/app/services/jwt.service';
import { LoginService } from 'src/app/services/login.service';
import { SharedService } from 'src/app/services/shared-service.service';
import { UserService } from 'src/app/services/user-service.service';

import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
  standalone: false
})
export class MenuComponent implements OnInit {
  constructor(
    public loginService: LoginService,
    private jwtService: JwtService,
    public sharedService: SharedService,
    public userService: UserService,
    public popoverCtrl: PopoverController,
    public router: Router,
    public changeDetector: ChangeDetectorRef
  ) { }

  convert = (str: string): string => {
    const [major, rest] = str.split(".");
    return `${major}.${rest[0]}.${rest.slice(1)}`;
  };
  currentUser;
  isThemeModalOpen = false
  themeList = themesValues
  selectedThemeImg
  versionNo = this.convert(environment.RasedVersion.toString())
  ngOnInit() {
    this.currentUser = this.loginService.isloggedin();
    let themeStored = localStorage.getItem('theme') ? localStorage.getItem('theme') : themeEnum.system
    this.sharedService.checkTheme(themeStored)
    this.selectedThemeImg = this.themeList.find(x => x.code == themeStored).iconURL

  }


  // Listen for the toggle check/uncheck to toggle the dark theme
  changeTheme(ev) {
    this.isThemeModalOpen = false
    this.sharedService.checkTheme(ev.code)
    this.selectedThemeImg = ev.iconURL
  }

  // Add or remove the "dark" class on the document body
  isMenuOpen = false;

  async logout() {
    this.closePopup()
    this.jwtService.signOut();
  }
  goTo(toUrl) {
    this.closePopup()
    this.router.navigate([toUrl]);
  }

  carCrash() {
  }
  changePassword() {
    this.closePopup()
    this.router.navigate(['/change-password']);
  }
  themeChange() { }
  closePopup() {
    this.isMenuOpen = false;
    this.popoverCtrl.getTop();
    this.popoverCtrl.dismiss();
  }

  changePin() {
    this.closePopup()
    this.router.navigate(['/change-pin'])
  }
}
