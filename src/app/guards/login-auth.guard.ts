import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { LoginService } from '../services/login.service';
import { StorageService } from '../services/storage/storage.service';
import { isPlatform } from '@ionic/angular';


@Injectable({
  providedIn: 'root'
})
export class LoginAuthGuard implements CanActivate {
  constructor(private router: Router, private storage: StorageService,private loginService : LoginService) { }
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    this.checkUserID()

    return true;
  }
  async checkUserID() {
    const userid: any = await this.storage.getStorageEncrypted('userId');
    if (isPlatform("capacitor") && userid != null) {
      if(this.loginService.forgotPin == true){
        this.router.navigate(["/login"])
      }
      else{
        this.router.navigate(["/terms-of-use"])
      }
    }
    else {
      this.router.navigate(["/login"])
    }
  }
}