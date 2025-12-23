import { Component, ElementRef, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { NavigationEnd, Router } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { BarCodeService } from 'src/app/services/bar-code.service';
import { JwtService } from 'src/app/services/jwt.service';
import { SharedService } from 'src/app/services/shared-service.service';
import { VehicleService } from 'src/app/services/vehicle.service';

@Component({
  selector: 'app-vin-vehicle-search',
  templateUrl: './vin-vehicle-search.component.html',
  styleUrls: ['./vin-vehicle-search.component.scss'],
  standalone: false
})
export class VinVehicleSearchComponent implements OnInit {
  @Input() goToUrl: string = ''


  constructor(private _fb: FormBuilder, private sharedService: SharedService, private _vehicleService: VehicleService) {
  }



  //============================================================================================
  ngOnInit() {
    this.isSubmited = false
  }

  vinNoForm = this._fb.group({
    ImportVehicleStaticInformation: this._fb.group({
      VehicleIdentificationNumber: ['', [Validators.required]]
    })
  });
  get VinNumber() {
    return this.vinNoForm.get('ImportVehicleStaticInformation').get('VehicleIdentificationNumber')
  }
  isSubmited = false
  async onVinSubmit() {
    this.isSubmited = true
    let getOwner = (this.goToUrl == '/vehicle-profile')
    this.vinNoForm.get('ImportVehicleStaticInformation').get('VehicleIdentificationNumber').setValue(this.VinNumber.value);
    this._vehicleService.searchByVinNumber(this.vinNoForm.value, this.goToUrl, getOwner).subscribe(result => {
      this.isSubmited = result
    });
  }
  clsAlphaNoOnly(event) {  // Accept only alpha numerics, no special characters 
    var ew = event.which;
    if (ew == 32)
      return true;
    if (48 <= ew && ew <= 57)
      return true;
    if (65 <= ew && ew <= 90)
      return true;
    if (97 <= ew && ew <= 122)
      return true;
    return false;
  }
  clsAlphOnly(event) {
    var charCode = event.which;

    if ((charCode > 64 && charCode < 91) || (charCode > 96 && charCode < 123) || charCode == 8)

      return true;
    else
      return false;
  }


}

