import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { CapacitorHttp } from '@capacitor/core';
import { AlertController, isPlatform } from '@ionic/angular';
import { Observable, from, of, throwError } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { LoginService } from './login.service';

import { HttpClient } from '@angular/common/http';
import { SharedService } from './shared-service.service';
@Injectable({
  providedIn: 'root',
})
export class JwtService {
  constructor(
    private sharedService: SharedService,
    public router: Router,
    private loginService: LoginService,
    private httpClient: HttpClient,
    private alertController: AlertController
  ) { }

  private basic(user: string, pass: string): string {
    return window.btoa(`${user}:${pass}`);
  }

  getNewToken(): Observable<string> {
    const user = this.loginService.isloggedin();
    const Http = CapacitorHttp;
    let options;
    if (isPlatform('capacitor')) {
      options = {
        url: `${environment.nodejsGateway}${environment.token}`,
        headers: { 'content-type': 'application/json' },
      };
    } else {
      options = {
        url: `${environment.nodejsGateway2}${environment.token}`,
        headers: { 'content-type': 'application/json', withCredentials: true },
        withCredentials: true,
      };
    }
    return from(Http.get(options)).pipe(
      map((response: any) => {
        this.loginService.isloggedin?.set(user);

        return response?.data?.accessToken; // Assuming the token is returned in the response
      })
    );
  }

  callGetMiddleware(getURL: string) {
    const Http = CapacitorHttp;
    let options = {
      url: `${getURL}`,
      headers: { 'content-type': 'application/json' },
    };
    return from(Http.get(options)).pipe();
  }

  callverifiyDocument(documentCode) {
    if (isPlatform('capacitor')) {
      const basicAuth = this.basic(
        environment.auth.verifyDocUser,
        environment.auth.verifyDocPass
      );
      const Http = CapacitorHttp;
      let options = {
        url: `${environment.verifyDocumentURL + documentCode}`,
        headers: {
          'content-type': 'application/json',
          Authorization: `Basic ${basicAuth}`,
        },
        withCredentials: true,
      };
      return from(Http.get(options)).pipe();
    } else {
      this.sharedService.presentToast('غير متوفرة');
      return null;
    }
  }

  callClearCookies() {
    let cookiesURL = '';
    if (isPlatform('capacitor')) {
      cookiesURL = environment.nodejsGateway + environment.clearAll;
    } else {
      cookiesURL = environment.nodejsGateway2 + environment.clearAll + "/1";
    }
    this.callGetMiddleware(cookiesURL).subscribe();
  }

  //========================================================================================
  call_api_backend(path, form) {
    form.appSpecs = { version: environment.RasedVersion, appName: 'Rased' };
    const Http = CapacitorHttp;
    let options;
    if (isPlatform('capacitor')) {
      options = {
        url: `${environment.mobileBaseURL}${path}`,
        headers: { 'content-type': 'application/json' },
        data: form,
      };
    } else {
      options = {
        url: `${environment.webBaseURL}${path}`,
        headers: { 'content-type': 'application/json' },
        data: form,
      };
    }
    return from(Http.post(options)).pipe(
      map((result: any) => {
        if (result.status == 200) {
          return result.data;
        } else {
          this.sharedService.presentToast('عفوا حدثت مشكلة بالخادم');
        }
      }),
      catchError((error) => {
        return this.sharedService.presentToast(error);
      })
    );
  }

  //========================================================================================

  callbackend(path, form) {
    if (isPlatform('capacitor')) {
      form.appSpecs = { version: environment.RasedVersion, appName: 'Rased' };

      if (path == '/login') {
        return this.loginMobile(form).pipe();
      } else {
        let url = `${environment.nodejsGateway}${path}`;
        return this.callNodejsMobile(url, form).pipe();
      }
    } else {
      form.version = 1;
      if (path == '/login') {
        return this.loginWeb(form);
      } else {
        let url = `${environment.nodejsGateway2}${path}`;
        return this.callNodejsWeb(url, form);
      }
    }
  }

  loginWeb(form) {
    const basicAuth = this.basic(
      environment.auth.rasedUser,
      environment.auth.rasedPass
    );

    return this.httpClient
      .post<any>(`${environment.nodejsGateway2}${environment.login}`, form, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Basic ${basicAuth}`,
        },
        withCredentials: true,
      })
      .pipe(
        map((result: any) => {
          if (
            result &&
            result?.data &&
            result?.data?.responseData &&
            result?.data?.responseData?.code == '200'
          ) {
            if (
              result?.attributes &&
              result?.attributes?.exitStateType == '3'
            ) {
              return result?.data;
            } else if (
              result?.attributes &&
              result?.attributes?.exitStateType == '2'
            ) {
              this.sharedService.presentToast(
                result?.data?.responseData?.resultAr
              );
              return null;
            } else {
              this.sharedService.presentToast(
                result?.data?.responseData?.resultAr
              );
              return null;
            }
            //Force to reset password
          } else if (result && result?.data?.responseData?.code == '203') {
            this.sharedService.presentToast('يجب إعادة تعيين كلمة المرور');
            this.router.navigate(['change-password']);
          } else if (
            result?.message?.resultAr &&
            result?.message?.resultAr != ''
          ) {
            this.sharedService.presentToast(result?.message?.resultAr);
            return null;
          } else if (
            result?.data?.responseData?.resultAr &&
            result?.data?.responseData?.resultAr != ''
          ) {
            this.sharedService.presentToast(
              result?.data?.responseData?.resultAr
            );
            return null;
          } else {
            this.sharedService.presentToast('حدث خطأ');
            return null;
          }
        }),
        catchError((error) => {
          if (error == 'TypeError: Failed to fetch') {
            return this.sharedService.presentToast(
              'يرجى التأكد من الاتصال بالانترنت'
            );
          } else {
            return this.sharedService.presentToast(error);
          }
        })
      );
  }

  callNodejsWeb(fullURL: any, form) {
    return this.httpClient
      .post<any>(fullURL, form, {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true,
      })
      .pipe(
        map((result: any) => {
          if (!fullURL.includes(environment.changePassword)) {
            if (result) {
              // result = this.checkExitStateType(result);
              return result;
            }
          } else {
            return result;
          }
        })
      );
  }
  //==============================================================================

  loginMobile(form) {
    const Http = CapacitorHttp;
    let options;
    const basicAuth = this.basic(
      environment.auth.rasedUser,
      environment.auth.rasedPass
    );
    if (isPlatform('capacitor')) {
      options = {
        url: `${environment.nodejsGateway}/login`,
        headers: {
          'content-type': 'application/json',
          Authorization: `Basic ${basicAuth}`,
        },
        data: form,
      };
    }
    return from(Http.post(options)).pipe(
      map((result: any) => {
        if (
          result?.status == 200 &&
          result?.data?.data?.responseData?.code == '200'
        ) {
          if (
            result?.data?.attributes &&
            result?.data?.attributes?.exitStateType == '3'
          ) {
            return result?.data?.data;
          } else if (
            result?.data?.attributes &&
            result?.data?.attributes?.exitStateType == '2'
          ) {
            this.sharedService.presentToast(
              result?.data?.attributes?.exitStateMsg
            );
            return null;
          } else {
            this.sharedService.presentToast(
              result?.data?.data?.responseData?.resultAr
            );
            return null;
          }
        } else if (
          result?.status == 200 &&
          result?.data?.data?.responseData?.code == '203'
        ) {
          if (
            result?.data?.attributes &&
            result?.data?.attributes?.exitStateType == '3'
          ) {
            this.sharedService.presentToast('يجب إعادة تعيين كلمة المرور');
            this.router.navigate(['change-password']);
          } else if (
            // if the user doesn't have the permission to access the app
            result?.data?.attributes &&
            result?.data?.attributes?.exitStateType == '2'
          ) {
            this.sharedService.presentToast(
              result?.data?.attributes?.exitStateMsg
            );
            return null;
          }
        } else if (
          result?.data?.message?.resultAr &&
          result?.data?.message?.resultAr != ''
        ) {
          this.sharedService.presentToast(result?.data?.message?.resultAr);
          return null;
        } else if (result?.data?.message) {
          this.sharedService.presentToast(result?.data?.message);
          return null;
        } else {
          this.sharedService.presentToast(result?.data);
          return null;
        }
      }),
      catchError((error) => {
        return this.sharedService.presentToast(
          'يرجى التأكد من الاتصال بالانترنت'
        );
      })
    );
  }

  //for mobile
  private callNodejsMobile(fullUrl: string, form) {
    const user = this.loginService.isloggedin();

    const Http = CapacitorHttp;
    let options;
    if (isPlatform('capacitor')) {
      options = {
        url: fullUrl,
        headers: { 'content-type': 'application/json' },
        // withCredentials: true,
        data: form,
      };
    }
    return from(Http.post(options)).pipe(
      switchMap((sourceValue) => {
        if (sourceValue?.['status'] == 200) {
          if (!fullUrl.includes(environment.changePassword)) {
            //   this.checkExitStateType(sourceValue?.['data']);
            return of(sourceValue?.['data']);
          } else {
            return of(sourceValue?.['data']);
          }
        } else if (sourceValue?.['status'] == 202) {
          this.sharedService.presentUpdateAlert();
          return of(null);
        } else {
          if (
            sourceValue?.['status'] == 403 ||
            sourceValue?.['status'] == 401
          ) {
            return this.getNewToken().pipe(
              switchMap((token) => {
                return this.callNodejsMobile(fullUrl, form).pipe();
              }),
              catchError((err) => {
                this.signOut();
                return throwError(err);
              })
            );
          } else if (sourceValue?.['status'] == 404) {
            this.sharedService.presentToast(
              'عفوا حدثت مشكلة بالخادم يرجي الرجوع لل admin'
            );
            return of(null);
          } else if (sourceValue?.['status'] == 500) {
            console.log('error 500');
            this.sharedService.presentToast(sourceValue?.['data']?.message);
            return of(null);
          } else {
            this.sharedService.presentToast('عفوا حدثت مشكلة بالخادم');
            return of(null);
          }
        }
      })
    );
  }

  checkExitStateType(result) {
    if (result == 'حدث خطا بالخادم') {
      this.sharedService.presentToast(result);
    } else if (result != null && result?.attributes?.exitState != null) {
      if (
        result?.attributes?.exitStateType != '3' ||
        result?.attributes?.exitStateType != '3'
      ) {
        if (
          result?.attributes?.exitStateMsg != null ||
          result?.attributes?.exitStateMsg != ''
        ) {
          this.sharedService
            .translate_ErrorMessage(
              result?.attributes?.ReturnCode,
              result?.attributes?.exitStateMsg
            )
            .subscribe((TranslateMsg) => {
              this.sharedService.presentToast(TranslateMsg);
            });
          // this.sharedService.presentToast(result?.attributes?.exitStateMsg);
        } else {
          // this.sharedService.presentToast(
          //   result?.response?.ExportWebServiceResponse?.ReturnMessage,
          // );
          this.sharedService
            .translate_ErrorMessage(
              result?.ExportWebServiceResponse?.ReturnCode,
              result?.ExportWebServiceResponse?.ReturnMessage
            )
            .subscribe((TranslateMsg) => {
              this.sharedService.presentToast(TranslateMsg);
            });
        }
      } else {
        return result;
      }
    } else if (result?.data != null && result?.data != '') {
      this.sharedService.presentToast(result?.data);
    } else if (result?.message != null && result?.message != '') {
      console.log('error 500');
      this.sharedService.presentToast(result?.message);
    } else {
      this.sharedService.presentToast(result);
    }
  }

  async signOut() {
    const alert = await this.alertController.create({
      message: ' هل أنت متأكد؟',
      cssClass: 'signOut-alert',
      mode: 'md',
      buttons: [
        {
          text: 'تراجع',
          cssClass: 'alert-button-cancel',
        },
        {
          text: 'تسجيل الخروج',
          cssClass: 'alert-button-confirm',
          handler: () => {
            this.callClearCookies(); // to clear all the cookies
            this.loginService.stopSession();
          },
        },
      ],
    });
    await alert.present();
  }

  callDisabled_backend(dURL, civilID) {
    const Http = CapacitorHttp;
    let form = {
      CivilId: civilID,
    };
    let disabledURL = '';
    if (isPlatform('capacitor')) {
      disabledURL = environment.mobileBaseURL + `${dURL}`;
    } else {
      disabledURL = environment.webBaseURL + `${dURL}`;
    }
    let options = {
      url: disabledURL,
      headers: { 'content-type': 'application/json' },
      // withCredentials: true,
      data: form,
    };

    return from(Http.post(options)).pipe(
      map((result: any) => {
        if (result) {
          return result.data;
        } else {
          this.sharedService.presentToast(result?.data?.WSMessage);
          return null;
        }
      })
    );
  }

  checkAppVersion() {
    if (isPlatform('capacitor')) {
      const Http = CapacitorHttp;
      let form = {
        appSpecs: { version: environment.RasedVersion, appName: 'Rased' },
      };
      let options = {
        url: `${environment.nodejsGateway}${environment.checkVersion}`,
        headers: { 'content-type': 'application/json' },
        // withCredentials: true,
        data: form,
      };

      return from(Http.post(options)).pipe(
        map((result: any) => {
          if (result) {
            if (result?.data == true) {
              return true;
            } else if (result?.['status'] == 202) {
              return false;
            }
          }
        }),
        catchError((err) => {
          this.sharedService.presentToast('تأكد من الاتصال بالإنترنت');
          return throwError(() => err);
        })
      );
    } else {
      return of(true);
    }
  }

  callRegisterNotification(url: string, form: any) {
    const apiUrl = `${environment.integrationMWBaseURL}${url}`;

    if (!isPlatform('capacitor')) {
      return throwError(
        () => new Error('Unsupported platform: Not running on Capacitor')
      );
    }

    const options = {
      url: apiUrl,
      headers: {
        'Content-Type': 'application/json',
      },
      withCredentials: true,
      data: form,
    };

    return from(CapacitorHttp.post(options)).pipe(
      map((response) => response),
      catchError((error) => throwError(() => error))
    );
  }

  getNotifications(url: string) {
    if (!isPlatform('capacitor')) {
      return throwError(
        () => new Error('Unsupported platform: Not running on Capacitor')
      );
    }
    const Http = CapacitorHttp;
    const options = {
      url: environment.integrationMWBaseURL + url,
      headers: {
        'content-type': 'application/json',
      },
      withCredentials: true,
    };
    return from(Http.get(options)).pipe(
      map(
        (response: any) => response,
        catchError((_e, _c) => '')
      )
    );
  }
}
