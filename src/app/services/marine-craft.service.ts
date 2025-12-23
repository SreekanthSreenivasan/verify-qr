import { Injectable, signal } from '@angular/core';
import { JwtService } from './jwt.service';
import { environment } from 'src/environments/environment';
import { map, of, switchMap } from 'rxjs';
import { SharedService } from './shared-service.service';

@Injectable({
  providedIn: 'root'
})
export class MarineCraftService {
  marineCraftSignal = signal<any | null>(null);
  marineCraftListSignal = signal<any | null>(null);

  constructor(private jwtService: JwtService, private _sharedService: SharedService
  ) { }

  getMarinceCraftList(marineCraftform) {
    return this.jwtService.callbackend(environment.marineCraftList, marineCraftform).pipe(map((result: any) => {
      if (result?.Response?.ReturnCode == '1') {
        this.marineCraftListSignal.set(result?.ExportGroup?.row)
        return true
      }
      else {
        if (result?.Response?.ReturnMessageAr && result?.Response?.ReturnMessageAr != '') { this._sharedService.presentToast(result?.Response?.ReturnMessageAr) }
        return false
      }
    }))
  }

  getMarinceCraftList_byAisNumber(marineCraftform) {
    return this.jwtService.callbackend(environment.marineCraftList_byAisNumber, marineCraftform).pipe(switchMap((result: any) => {
      if (result?.Response?.ReturnCode == '1') {
        result?.ExportOutput
        let detailsForm = {
          "ImportMaritimeCraftDetails": {
            "CraftCharacters": result?.ExportOutput?.CraftCharacters,
            "CraftNumber": result?.ExportOutput?.CraftNumber
          }
        }
        return this.getMarinceCraftdetails(detailsForm).pipe()

      }
      else {
        if (result?.Response?.ReturnMessageAr && result?.Response?.ReturnMessageAr != '') { this._sharedService.presentToast(result?.Response?.ReturnMessageAr) }
        return of(false)
      }
    }))
  }
  getMarinceCraftdetails(marineCraftform) {
    return this.jwtService.callbackend(environment.marineCraftDetails, marineCraftform).pipe(map((result: any) => {
      if (result?.Response?.ReturnCode == '1') {
        this.marineCraftSignal.set(result)
        return true
      }
      else {
        if (result?.Response?.ReturnMessageAr && result?.Response?.ReturnMessageAr != '') { this._sharedService.presentToast(result?.Response?.ReturnMessageAr) }
        return false
      }
    }))
  }



}
