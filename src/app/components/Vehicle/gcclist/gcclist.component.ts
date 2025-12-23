import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { SharedService } from 'src/app/services/shared-service.service';
import { VehicleService } from 'src/app/services/vehicle.service';

@Component({
  selector: 'app-gcclist',
  templateUrl: './gcclist.component.html',
  styleUrls: ['./gcclist.component.scss'],
  standalone: false
})
export class GCCListComponent implements OnInit {
  @Input() filterTerm = ''
  @Input() gccVehicles
  @Input() plateCategory
  @Input() plateCode
  @Input() goToUrl: string = ''
  isSubmited = false



  constructor(private vehicleService: VehicleService, private router: Router, private modalController: ModalController, private sharedService: SharedService) {

  }
  ngOnInit() {
  }
  filterChanged(e) {
    this.filterTerm = e
  }
  async dismissModal() {
    while (await this.modalController.getTop() !== undefined) {
      await this.modalController.dismiss();
    }
  }

  getVehicleIndicatorForForeigner(selectedVehicle) {
    this.dismissModal()
    let countryCode = selectedVehicle?.ExportGrpGdc2moiCountry?.MoiIdentifier
    let plateChracter = selectedVehicle?.ExportGrpEnglishViolationDetails?.ForeignPlateCharacters
    let plateNumber = selectedVehicle?.ExportGrpGdc2moiMovementInformation?.PlateNumber


    let RSAH
    this.vehicleService.get_RSAH_VechileIndicators('F', "", "", plateNumber, plateChracter, countryCode).subscribe(IndicatorResult => {
      if (IndicatorResult) {
        RSAH = IndicatorResult;
        let getOwner = (this.goToUrl == '/vehicle-profile')
        this.vehicleService.set_ForeignerVehicleInfromation(selectedVehicle, RSAH, "F", false, countryCode, this.plateCategory, this.plateCode, getOwner).subscribe(res => {
          this.vehicleService.SelectedVehicleSignal.set(res)
          this.router.navigate([this.goToUrl]);
        })
      }
    })
  }
}
