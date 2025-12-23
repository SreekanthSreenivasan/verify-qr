import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { LoginService } from '../services/login.service';
import { PersonService } from '../services/person.service';

@Injectable({
  providedIn: 'root'
})
export class PersonListGuard implements CanActivate {
  constructor(private router: Router, private personService: PersonService, private loginService: LoginService) { }
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    //console.log(this.personService.getPersonListSubject)
    if (this.personService.personListSignal() && this.personService.personListSignal()?.length > 0) {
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
