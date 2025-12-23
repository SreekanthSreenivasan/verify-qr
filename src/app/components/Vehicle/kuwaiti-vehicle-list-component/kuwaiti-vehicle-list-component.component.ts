import { Component, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { SharedService } from 'src/app/services/shared-service.service';
import { VehicleService } from 'src/app/services/vehicle.service';

@Component({
  selector: 'app-kuwaiti-vehicle-list-component',
  templateUrl: './kuwaiti-vehicle-list-component.component.html',
  styleUrls: ['./kuwaiti-vehicle-list-component.component.scss'],
  standalone: false
})
export class KuwaitiVehicleListComponentComponent implements OnInit {
  @Input() filterTerm = ''
  @Input() kVehicles
  @Input() plateNumber
  @Input() goToUrl: string = ''
  isSubmited = false



  constructor(private vehicleService: VehicleService, private router: Router, private modalController: ModalController, private sharedService: SharedService) {
  }
  ngOnInit() { }
  filterChanged(e) {
    this.filterTerm = e
  }
  async dismissModal() {
    while (await this.modalController.getTop() !== undefined) {
      await this.modalController.dismiss();
    }
  }

  async getVehicleIndicator(SelectedVehicle) {
    this.isSubmited = true
    let RSAH
    this.dismissModal();
    this.sharedService.dismissLoading()
    this.vehicleService.get_RSAH_VechileIndicators('K', SelectedVehicle?.ExportGrpVehicleStaticInformation.VehicleIdentificationNumber.trim(), SelectedVehicle.ExportGrpVehicleOwnerRegistration.Identifier.trim(), "", "", "").subscribe(async IndicatorResult => {
      if (IndicatorResult) {
        RSAH = IndicatorResult;
        let getOwner = (this.goToUrl == '/vehicle-profile')
        this.vehicleService.set_KuwaitiVehicleInfromation(SelectedVehicle, RSAH, this.plateNumber, 'K', true, getOwner).subscribe(res => {
          this.vehicleService.SelectedVehicleSignal.set(res)
          if (this.goToUrl != '') {
            //let latestviolation =this.vehicleService.latestViolationsSubjectValue
            this.vehicleService.getLast24hr_violations(this.vehicleService.SelectedVehicleSignal()).subscribe(result => {
              let latestviolation = result
              this.vehicleService.latestViolationsSignal.set(result)
              this.isSubmited = false
              if (this.goToUrl == '/direct-violation') {
                if (latestviolation && latestviolation?.length > 0) {
                  this.router.navigate(['/get-last24hr-violations'], { queryParams: { type: 'direct' } });
                }
                else {
                  this.router.navigate([this.goToUrl]);
                }
              }
              else {
                this.router.navigate([this.goToUrl]);
              }
            })

          }
        })

      }
    })
  }

}
