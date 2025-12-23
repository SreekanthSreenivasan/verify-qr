import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AlertController, AnimationController, IonicSafeString, LoadingController, ModalController, PopoverController, ToastController, isPlatform } from '@ionic/angular';
import { catchError, map, of } from 'rxjs';
import { StatusBar, Style } from '@capacitor/status-bar';
import {
  ThemeDetection,
  ThemeDetectionResponse,
} from '@awesome-cordova-plugins/theme-detection/ngx';
import { themeEnum } from '../models/Theme';
import { PushNotifications } from '@capacitor/push-notifications';
import { AndroidSettings, IOSSettings, NativeSettings } from 'capacitor-native-settings';
import { DynamicPopoverComponent } from '../components/dynamic-popover/dynamic-popover.component';
import { ImageViewerComponent } from '../components/image-viewer/image-viewer.component';
import { DeviceSecurityDetect } from '@capacitor-community/device-security-detect';

@Injectable({
  providedIn: 'root'
})
export class SharedService {

  // public ocrResultLoader: boolean = false;
  showOnlyMap: boolean = false; // this variable is used to show the location map page without any actions, used in statistics and last 24 hrs violation page;
  showOnlyMapCordinates: any;
  showNotificationPopup = true;
  constructor(private toastController: ToastController,
    private http: HttpClient,
    private themeDetection: ThemeDetection,
    private modalController: ModalController,
    private alertController: AlertController, private loadingController: LoadingController,
    private _popoverControler: PopoverController,

  ) { }
  async dismissLoading() {
    console.log("dismissLoading")
    // this.ocrResultLoader = false;
    while (await this.loadingController.getTop() !== undefined) {
      await this.loadingController.dismiss();
    }
  }
  async dismissPopover() {
    while (await this._popoverControler.getTop() !== undefined) {
      await this._popoverControler.dismiss();
    }
  }


  async presentToast(errorMessage: string) {
    console.log('presentToast')
    this.dismissLoading()
    const toast = await this.toastController.create({
      icon: "",
      animated: true,//"close-circle-outline",
      leaveAnimation: ((baseEl: any, opts?: any) => {
        var anim1 = new AnimationController().create()
          .addElement(toast)
          .duration(1000)
          .iterations(1)
          .easing("ease-out")
          .fromTo('opacity', '1', '0');
        //.fromTo('transform', 'rotate(0deg)', 'rotate(360deg)')
        return anim1;
      }),

      message: errorMessage,
      cssClass: "toast-custom-class",
      color: "danger",
      duration: 3000,
      position: 'bottom'
    });
    toast.present();
  }

  async presentInfoToast(errorMessage: string) {
    this.dismissLoading()
    const toast = await this.toastController.create({
      icon: "information-circle-outline",
      animated: true,//"close-circle-outline",
      leaveAnimation: ((baseEl: any, opts?: any) => {
        var anim1 = new AnimationController().create()
          .addElement(toast)
          .duration(1000)
          .iterations(1)
          .easing("ease-out")
          .fromTo('opacity', '1', '0');
        //.fromTo('transform', 'rotate(0deg)', 'rotate(360deg)')
        return anim1;
      }),

      message: errorMessage,
      cssClass: "toast-outline-custom-class",
      duration: 3000,
      position: 'bottom'
    });
    toast.present();
  }

  async presentSuccessToast(_Message) {
    this.dismissLoading()
    const toast = await this.toastController.create({
      icon: "",
      animated: true,//"close-circle-outline",
      leaveAnimation: ((baseEl: any, opts?: any) => {
        var anim1 = new AnimationController().create()
          .addElement(toast)
          .duration(1000)
          .iterations(1)
          .easing("ease-out")
          .fromTo('opacity', '1', '0');
        //.fromTo('transform', 'rotate(0deg)', 'rotate(360deg)')
        return anim1;
      }),

      message: _Message,
      color: "success",
      duration: 3000,
      position: 'bottom'
    });
    toast.present();
  }

  async presentEmptyToast() {
    const toast = await this.toastController.create({
      message: "ادخل البيانات المطلوبة",
      cssClass: "toast-custom-class",
      color: "danger",
      duration: 3000,
      position: 'bottom'
    });
    toast.present();
  }
  async presentUpdateAlert() {
    const alert = await this.alertController.create({
      message: '<ion-row class="text-center"><i class="bi bi-exclamation-circle UpdateIcon w-100"></i></ion-row> '
        + '<ion-row class="mt-1 text-center fontBold UpdateMessage first">يتوفر نسخة أحدث </ion-row>'
        + '<ion-row class="mt-2 text-center fontMedium UpdateMessage second">يجب تحديث التطبيق للإستمرار في استخدامه</ion-row>',
      cssClass: 'update-alert',
      buttons: [
        {
          text: 'تحديث',
          cssClass: 'alert-button-confirm',
          handler: () => {
            console.log('Confirm Okay');
            //you can write your code or redirection 
            // sample redirection code 

            if (isPlatform('ios')) {
              window.open("https://apps.apple.com/us/app/%D8%B1%D8%A7%D8%B5%D8%AF-%D9%88%D8%B2%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D8%AF%D8%A7%D8%AE%D9%84%D9%8A%D8%A9/id6452395174")
            }
            else if (isPlatform('android')) {
              window.open("https://www.dropbox.com/sh/ahq0ui9mya4cjyw/AACbuurK2ZGj0BkNMKbQUTiea?dl=0");
            }
          }
        }
      ]
    });
    await alert.present();
  }

  async checkPermissionNotification() {
    let permStatus = isPlatform('capacitor') ? await PushNotifications.checkPermissions() : { 'receive': 'granted' };
    if (permStatus.receive === 'granted') {
      return true;
    }
    else {
      if (this.showNotificationPopup) {
        return false;
      }
      else {
        return true;
      }
    }
  }

  async presentNotificationAllowAlert() {
    if (await this.checkPermissionNotification() == false) {
      const popover = await this._popoverControler.create({
        component: DynamicPopoverComponent,
        componentProps: {
          data: 'notification-alert',
        },
        cssClass: 'dynamic-popover',
        backdropDismiss: false,
      });
      await popover.present();
      const { data } = await popover.onWillDismiss();
      if (data.confirmed == true) {
        this.openNotificationSettings()
      }
      else {
        this.showNotificationPopup = false;
      }
    }
  }

  async openNotificationSettings() {
    try {
      console.log('Opening location settings...');
      await NativeSettings.open({
        optionAndroid: AndroidSettings.AppNotification,
        optionIOS: IOSSettings.Notifications,
      });
    } catch (error) {
      console.error('Error opening location settings:', error);
    }
  }

  async CarCrash() {
    const alert = await this.alertController.create({
      message: "قريباً",
      cssClass: 'carAccident-alert',
      buttons: [
        {
          text: 'تم',
        }
      ]
    });
    await alert.present();
  }
  async presentAlert(message: string) {

    const alert = await this.alertController.create({
      message: message,
      cssClass: 'carAccident-alert',
      buttons: [
        {
          text: 'تم',
        }
      ]
    });
    await alert.present();
  }

  translate_ErrorMessage(code: any, message: string): any {
    console.log("translate_ErrorMessage", code);
    const path = '../../assets/Rased-errors.json';
    const errorCode = Number(code);

    if (!isNaN(errorCode)) {
      return this.http.get<any[]>(path).pipe(
        map((errors: any[]) => {
          const error = errors.find((el: any) => el?.Message === message);
          return error?.MessageAR || message;
        }),
        catchError(() => of(message)) // Optional: Fallback in case file read fails
      );
    }
    // Return an observable even if the input is invalid
    return of(message);
  }

  //=========================
  checkTheme(selectedTheme) {
    switch (selectedTheme) {
      case '':
      case null:
      case undefined:
      case themeEnum.system: {
        this.isDarkModeEnabled().then(async (response) => {

          if (response?.value) {
            document.body.classList.add('dark');
            document.documentElement.classList.toggle('ion-palette-dark', true);
            await StatusBar.setBackgroundColor({ color: '#00000000' });
            await StatusBar.setStyle({ style: Style.Dark });
          } else {
            document.body.classList.remove('dark');
            document.documentElement.classList.toggle('ion-palette-dark', false);
            await StatusBar.setBackgroundColor({ color: '#00000000' });
            await StatusBar.setStyle({ style: Style.Light }); // Use the Style enum
          }

        });

        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

        // Initialize the dark theme based on the initial
        // value of the prefers-color-scheme media query
        this.toggleDarkTheme(prefersDark.matches);

        // Listen for changes to the prefers-color-scheme media query
        prefersDark.addEventListener('change', (mediaQuery) => {
          this.toggleDarkTheme(mediaQuery.matches)
        }
        );
        localStorage.setItem('theme', themeEnum.system)
        break;
      }
      case themeEnum.dark: {
        this.toggleDarkTheme(true)
        localStorage.setItem('theme', themeEnum.dark)
        break;
      }
      case themeEnum.light: {
        this.toggleDarkTheme(false)
        localStorage.setItem('theme', themeEnum.light)
        break;
      }
    }
  }

  private async isDarkModeEnabled(): Promise<ThemeDetectionResponse> {
    try {
      let dark_mode_enabled: ThemeDetectionResponse =
        await this.themeDetection.isDarkModeEnabled();
      return dark_mode_enabled;
    } catch (e) {
      console.log(e);
    }
  }


  async toggleDarkTheme(isDark) {
    if (isDark) {
      document.documentElement.setAttribute("data-bs-theme", 'dark')
      document.documentElement.classList.toggle('ion-palette-dark', isDark);
      await StatusBar.setBackgroundColor({ color: '#00000000' });
      await StatusBar.setStyle({ style: Style.Dark });
    }
    else {
      document.documentElement.setAttribute("data-bs-theme", 'light')
      document.documentElement.classList.toggle('ion-palette-dark', isDark);
      await StatusBar.setBackgroundColor({ color: '#00000000' });
      await StatusBar.setStyle({ style: Style.Light });
    }

    document.body.classList.toggle('dark', isDark);
  }

  // check if the current theme is dark
  isAppInDarkMode() {
    if (localStorage.getItem("theme") == themeEnum.dark)
      return true
    else if (localStorage.getItem("theme") == themeEnum.system) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    else
      return false
  }

  async showImage(Image) {
    const popover = await this._popoverControler.create({
      component: ImageViewerComponent,
      componentProps: {
        Image
      },
      backdropDismiss: true,
      cssClass: 'image-popover',
    });
    await popover.present()
  }

  digitsOnly(event: { charCode: any; }) {
    var k;
    k = event.charCode;
    return k >= 48 && k <= 57;
  }

  async checkSecurity() {
    const isJailBreakOrRooted = await DeviceSecurityDetect.isJailBreakOrRooted();
    if (isJailBreakOrRooted.value) {
      console.warn('The device is rooted or jailbroken!');
    } else {
      console.log('The device is secure.');
    }
  }
}



