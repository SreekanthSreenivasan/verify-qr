
import { HttpEvent, HttpInterceptor, HttpHandler, HttpRequest, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
 
 import { Observable, throwError } from 'rxjs';
 
 import { retry, catchError } from 'rxjs/operators';
import { SharedService } from './services/shared-service.service';

@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {

  constructor(private _sharedService:SharedService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
       
    return next.handle(request)
 
      .pipe(
 
        retry(1),
 
        catchError((error: HttpErrorResponse) => {
          
          let errorMessage :any;
 
          if (error.error instanceof ErrorEvent) {
             console.log("client-side error")
             console.log(error)
             // client-side error
             errorMessage =error.error.message;
 
          } else {
            
             // server-side error
             console.log("server-side error")
             if(error.status == 0){
              errorMessage =  "لا يمكن الوصول للخادم";

             }else{
              errorMessage = "حدثت مشكلة في الخادم";
             }
             
          }
        this._sharedService.presentToast(errorMessage);
          return throwError(errorMessage);
 
        })
 
      )
 
  }
}
