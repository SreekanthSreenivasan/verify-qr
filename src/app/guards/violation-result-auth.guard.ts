import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { LoginService } from '../services/login.service';
import { ViolationService } from "../services/violation.service";
import { Location } from '@angular/common';


@Injectable({
  providedIn: 'root'
})
export class ViolationResultAuthGuard implements CanActivate {
  constructor(private router: Router, private violationService: ViolationService,
    private loginService: LoginService) { }
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    if (this.violationService.VioationResultSignal() != null) {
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