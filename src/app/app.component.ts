import { Component } from '@angular/core';
import { NavigationBar } from '@hugotomazi/capacitor-navigation-bar';
import { AlertController, Platform, isPlatform } from '@ionic/angular';
import { TextZoom, SetOptions } from '@capacitor/text-zoom';

import { result } from 'lodash';
import { SharedService } from './services/shared-service.service';
import { FcmService } from './services/FCM/push-notification.service';
import { SplashScreen } from '@capacitor/splash-screen';
import { JwtService } from './services/jwt.service';
import {
  FirebaseRemoteConfig,
  GetValueSource,
} from '@capacitor-firebase/remote-config';
import { ScreenOrientation } from '@capacitor/screen-orientation';
import { themeEnum } from './models/Theme';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  key: string = 'environmentRased';
  valueBoolean: any;
  sourceBoolean: any;
  constructor(
    private sharedService: SharedService,
    private alertCtrl: AlertController,
    private platform: Platform,
    private fcm: FcmService,
    private jwtServices: JwtService
  ) {
    this.platform
      .ready()
      .then(() => {
        if (isPlatform('capacitor')) {
          this.configureSplashScreen();
          this.fcm.initPush();
          this.lockOrientation();
          TextZoom.get().then(() => {
            var options: SetOptions = {
              value: 1.0,
            };
            TextZoom.set(options);
          });
          NavigationBar.setTransparency({ isTransparent: true });
          if (!localStorage.getItem('theme')) {
            localStorage.setItem('theme', themeEnum.system);
          }
          this.sharedService.checkTheme(localStorage.getItem('theme'));
        }
      })
      .catch((e) => {
        console.log('error fcm: ', e);
      });
  }

  async ngOnInit() {
    if (isPlatform('capacitor')) {
      // this.activate()
      // this.fetchAndActivate()
      // this.fetchConfig()
      // this.getBoolean()
    }
    await this.sharedService.checkSecurity();
  }

  async configureSplashScreen() {
    if (isPlatform('android')) {
      SplashScreen.hide();
    }
    const lottie = (window as any).lottie;
    if (isPlatform('ios')) {
      if (lottie) {
        console.log('lottie', lottie);
        await lottie?.splashscreen.hide();
      }
    }
    setTimeout(() => {
      SplashScreen.hide();
    }, 100);
  }

  public async activate(): Promise<void> {
    await FirebaseRemoteConfig.activate();
  }

  public async fetchAndActivate(): Promise<void> {
    await FirebaseRemoteConfig.fetchAndActivate();
  }

  public async fetchConfig(): Promise<void> {
    await FirebaseRemoteConfig.fetchConfig({
      minimumFetchIntervalInSeconds: 2,
    });
  }
  public async getBoolean(): Promise<void> {
    const result = await FirebaseRemoteConfig.getBoolean({ key: this.key });
    this.valueBoolean = result.value + '';
    this.sourceBoolean = this.mapGetValueSourceToString(result.source);
    console.log(this.valueBoolean, '115');
    console.log(this.sourceBoolean, '116');
  }
  private mapGetValueSourceToString(
    source: GetValueSource | undefined
  ): string {
    switch (source) {
      case GetValueSource.Default:
        return 'Default';
      case GetValueSource.Remote:
        return 'Remote';
      case GetValueSource.Static:
        return 'Static';
      default:
        return 'Unknown';
    }
  }
  async lockOrientation() {
    await ScreenOrientation.lock({ orientation: 'portrait' });
  }
}
