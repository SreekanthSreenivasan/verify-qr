import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { LoginService } from './services/login.service';
import { ToastController } from '@ionic/angular';
import { HTTP_INTERCEPTORS, HttpEvent, HttpErrorResponse, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpHandler, HttpRequest } from '@angular/common/http';
import { BehaviorSubject, EMPTY, Observable, throwError } from 'rxjs';
import { catchError, filter, finalize, map, switchMap, take, tap } from 'rxjs/operators';
import '@capacitor-community/http';
import { User } from './models/person';
import { JwtService } from './services/jwt.service';
import { SharedService } from './services/shared-service.service';
import { LoaderService } from './services/loader.service';
@Injectable()
export class JwtInterceptorService implements HttpInterceptor {

  constructor(private loaderService: LoaderService, private router: Router, private loginService: LoginService, private http: HttpClient, private ErrorHandler: SharedService, private jwtService: JwtService) { }
  private isRefreshing = false;
  private refreshTokenSubject: BehaviorSubject<any> = new BehaviorSubject<any>(null);


  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<any> {
    if (this.loaderService.isLoaderOpen) {
      this.loaderService.showHttploader();
    }
    let authReq = req;
    const user = this.loginService.isloggedin();
    const isApiUrl = req.url.startsWith(environment.nodejsGateway2);
    return next.handle(authReq).pipe(
      // tap((res:any)=>console.log("res here -- ",res)),
      catchError(error => {
        if (error instanceof HttpErrorResponse && isApiUrl && (error.status === 401 || error.status === 403)) {
          return this.handle401Error(authReq, next);
        }
        //this.ErrorHandler.presentToast(error.message);
        console.log(error.message)
        return throwError(error);
      }),
      finalize(() => {
        this.loaderService.hideHttploader()
      })
    );
  }

  private handle401Error(request: HttpRequest<any>, next: HttpHandler) {

    if (!this.isRefreshing) {

      this.isRefreshing = true;
      this.refreshTokenSubject.next(null);

      return this.refreshToken().pipe(
        switchMap((token: any) => {
          this.isRefreshing = false;
          this.saveToken(token.accessToken);
          this.refreshTokenSubject.next(token.accessToken);

          return next.handle(this.addTokenHeader(request, token.accessToken)).pipe(tap(data => console.log("ba3mel a5er request ")))
        }),
        catchError((err) => {
          this.isRefreshing = false;

          this.signOut();
          return throwError(err);
        })
      );
    }

    return EMPTY;
  }



  public saveToken(token: string): void {
    let user = new User();
    this.loginService.isloggedin.set(user);
  }

  refreshToken(): Observable<any> {
    const refreshTokenUrl = `${environment.nodejsGateway2}${environment.token}`;
    return this.http.get<any>(refreshTokenUrl, {
      headers: { 'Content-Type': 'application/json' },
      withCredentials: true
    });
  }


  private addTokenHeader(request: HttpRequest<any>, token: string) {
    return request;
  }
  signOut(): void {

    this.jwtService.callClearCookies(); // to clear all the cookies 
    this.loginService.stopSession()
  }
}
export const JwthInterceptorProviders = [
  { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptorService, multi: true },
];