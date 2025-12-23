import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { JwtService } from './jwt.service';
import { LoginService } from './login.service';
import { map } from 'rxjs/operators';
import { DateFormatPipe } from '../custom-pipes/date-format.pipe';
import { SharedService } from './shared-service.service';


@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private jwtService: JwtService, private loginService: LoginService,
    public _sharedService: SharedService, private datePipe: DateFormatPipe) {


  }
  private ExpiryDate = ''




  getUserData(path, form) {
    return this.jwtService.callbackend(path, form).pipe();
  }


  getUserTransactions_SU001(userId: string) {
    let body = {
      ImportUser: {
        Number: userId,
      },
      ImportSuSystemType: {
        Code: environment.system_name,
      },
    };

    return this.jwtService.callbackend(environment.userAuth, body).pipe(map(
      (result: any) => {
        if (result) {
          return result?.ExportGroup?.row.map(
            (e: any) => e.ExpGrpSuFunction.Code
          );
        }
        else
          return [];
      }));
  }

  resetform(formCleared: FormGroup) {
    formCleared.reset();
  }
  //=======================================================

  userRSAKForm =
    {
      ImportPermanentPerson: {
        CivilIdNumber: '',
      },
      ImportMoiPerson:
      {
        FileNumber: ''
      }
    };

}
