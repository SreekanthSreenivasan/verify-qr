import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { IonicModule, IonicRouteStrategy } from '@ionic/angular';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { myCustomPageTransition } from './models/customAnimation';
import { NgIdleKeepaliveModule } from '@ng-idle/keepalive';
import { SharedModule } from './shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { NativePageTransitions } from '@awesome-cordova-plugins/native-page-transitions/ngx';
import { HttpErrorInterceptor } from './http-error.interceptor';
import { JwthInterceptorProviders } from './jwtToken-interceptor.service';
// import { AuthGuard } from './guards/auth-guard';
// import { PersonAuthGuard } from './guards/person-auth-guard';
// import { VehicleAuthGuard } from './guards/vehicle-auth-guard';
// import { VehicleListGuard } from './guards/vehicle-list.guard';
// import { PersonListGuard } from './guards/person-list.guard';
import { DateFormatPipe } from './custom-pipes/date-format.pipe';
import { CookieService } from 'ngx-cookie-service';
import { Keyboard } from '@awesome-cordova-plugins/keyboard/ngx';
import { ThemeDetection } from "@awesome-cordova-plugins/theme-detection/ngx";
import { FlatpickrModule } from 'angularx-flatpickr';
import { NativeGeocoder } from "@awesome-cordova-plugins/native-geocoder/ngx"
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule,
    IonicModule.forRoot({ animated: true, navAnimation: myCustomPageTransition, innerHTMLTemplatesEnabled: true }),
    NgIdleKeepaliveModule.forRoot(),
    FlatpickrModule.forRoot(),
    SharedModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    BrowserAnimationsModule
  ],
  providers: [
    // StatusBar,
    NativePageTransitions,
    ThemeDetection,
    {
      provide: RouteReuseStrategy,
      useClass: IonicRouteStrategy
    },
    provideAnimationsAsync(),
    Keyboard,
    {

      provide: HTTP_INTERCEPTORS,
      useClass: HttpErrorInterceptor,
      multi: true

    },
    JwthInterceptorProviders,
    // AuthGuard,
    // PersonAuthGuard,
    // VehicleAuthGuard,
    // VehicleListGuard,
    // PersonListGuard,
    DateFormatPipe,
    CookieService,
    NativeGeocoder,
  ],
  bootstrap: [AppComponent],
})
export class AppModule { }
