import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { VehicleService } from 'src/app/services/vehicle.service';
import { LoginService } from '../services/login.service';

@Injectable({
  providedIn: 'root'
})
export class VehicleAuthGuard implements CanActivate {
  constructor(private router: Router, private vehicleService: VehicleService, private loginService: LoginService) { }
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {

    if (this.vehicleService.SelectedVehicleSignal()?.VehicleInfo != null) {
      return true
    }
    else {
      if (this.loginService?.isloggedin() != null && this.loginService?.isloggedin().userId != '') {
        this.router.navigate(['home'])
        return true
      } else {
        // this.loginService.stopSession("home")
        this.router.navigate(['login'])
        return false
      }

    }
  }


}
