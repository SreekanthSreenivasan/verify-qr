import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { LoginService } from '../services/login.service';
import { VehicleService } from '../services/vehicle.service';

@Injectable({
  providedIn: 'root'
})
export class VehicleListGuard implements CanActivate {
  constructor(private router: Router, private vehicleService: VehicleService
    , private loginService: LoginService) { }
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    let validRoute = false;

    if (this.vehicleService.VehiclesListSignal()?.Vehicles_List?.ExportGroup?.row?.length > 0 || this.vehicleService.VehiclesListSignal()?.Vehicles_List?.length > 0) {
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
