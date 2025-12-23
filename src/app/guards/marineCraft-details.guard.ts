import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { LoginService } from '../services/login.service';
import { VehicleService } from '../services/vehicle.service';
import { MarineCraftService } from '../services/marine-craft.service';

@Injectable({
  providedIn: 'root'
})
export class MarineCraftDetailsGuard implements CanActivate {
  constructor(private router: Router, private craftService: MarineCraftService
    , private loginService: LoginService) { }
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    let validRoute = false;
    // console.log(this.vehicleService.get_VehiclesList()?.Vehicles_List?.ExportGroup?.row)
    if (this.craftService.marineCraftSignal()) {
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
