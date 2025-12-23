import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { NavController, Platform, IonRouterOutlet, ViewDidEnter, isPlatform } from '@ionic/angular';
import { Location } from "@angular/common"
import { JwtService } from 'src/app/services/jwt.service';
import { filter } from 'rxjs';
import { CustomBackTransition } from 'src/app/models/customAnimation';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SharedService } from 'src/app/services/shared-service.service';
import { ViolationService } from 'src/app/services/violation.service';

@Component({
  selector: 'app-rased-header',
  templateUrl: './rased-header.component.html',
  styleUrls: ['./rased-header.component.scss'],
  standalone: false
})
export class RasedHeaderComponent implements OnInit, ViewDidEnter {
  @ViewChild(IonRouterOutlet, { static: true }) routerOutlet: IonRouterOutlet;
  previousUrl: string;
  isMenuOpen = false
  hideBack = false;
  profilePage = false
  @Input() pageTitle: string;
  @Input() listCount

  constructor(public location: Location, public router: Router, public platform: Platform,
    private jwtService: JwtService,
    private sharedService: SharedService,
    private violationService: ViolationService,
    public navCtrl: NavController) {
    this.backButtonEvent()

    router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.previousUrl = event.url;
      });
  }
  ionViewDidEnter(): void {
    this.set_statusbar()
  }

  ngOnInit() {
    this.hideBack = this.location.isCurrentPathEqualTo('/change-password') || this.location.isCurrentPathEqualTo('/home')
    this.set_statusbar()
  }
  cameraPages = ['/qr-code', '/search-by-vinnumber']

  async set_statusbar() {
    if (isPlatform('capacitor')) {
      this.profilePage = this.location.isCurrentPathEqualTo('/person-profile') || this.location.isCurrentPathEqualTo('/vehicle-profile')
    }
    // if (this.sharedService.isAppInDarkMode()) {
    //   await StatusBar.setBackgroundColor({ color: '#00000000' });
    //   await StatusBar.setStyle({ style: Style.Dark });
    // }
    // else {
    //   await StatusBar.setBackgroundColor({ color: '#00000000' });
    //   await StatusBar.setStyle({ style: Style.Light });
    // }

  }



  goback() {
    this.set_statusbar();

    const shouldClearViolationData =
      this.location.isCurrentPathEqualTo('/indirect-violation') ||
      this.location.isCurrentPathEqualTo('/direct-violation') ||
      this.location.isCurrentPathEqualTo('/report-accident');

    if (shouldClearViolationData) {
      console.log('Clearing violation subjects');
      this.violationService.clearViolationSubjects();
    }

    if (this.location.isCurrentPathEqualTo('/home')) {
      this.jwtService.signOut();
      return;
    }

    if (this.cameraPages.includes(this.previousUrl)) {
      this.router.navigate(['/home']);
      return;
    }

    this.navCtrl.setDirection('back', true, 'back', CustomBackTransition);
    this.location.back();
  }

  backButtonEvent() {
    this.platform.backButton.subscribeWithPriority(10, () => {
      this.goback()
    })
  }

  goTo(toUrl) {
    this.router.navigate([toUrl]);
  }
}
