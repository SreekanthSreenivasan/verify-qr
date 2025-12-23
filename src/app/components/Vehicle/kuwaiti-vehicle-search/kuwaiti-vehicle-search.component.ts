import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize, of, switchMap, tap } from 'rxjs';
import { RSAE, RSAE_Row } from 'src/app/models/vehicle';
import { SharedService } from 'src/app/services/shared-service.service';
import { VehicleService } from 'src/app/services/vehicle.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-kuwaiti-vehicle-search',
  templateUrl: './kuwaiti-vehicle-search.component.html',
  styleUrls: ['./kuwaiti-vehicle-search.component.scss'],
  standalone: false
})
export class KuwaitiVehicleSearchComponent implements OnInit {
  goToUrl: any;
  constructor(private fb: FormBuilder, private router: Router,
    private sharedService: SharedService, private vehicleService: VehicleService) { }
  ngOnInit() {
    //if is modal than means we are in the get vilated vehicle page 
    this.navigationUrl = this.isModal ? '/direct-violation' : '/vehicle-profile';
    const currentUrl = this.router.url;
    console.log('Current URL:', currentUrl);

    this.goToUrl = currentUrl.includes('/get-accident-vehicle')
      ? '/report-accident'
      : '/direct-violation';
  }
  filterChanged(e) {
    this.filterTerm = e
  }
  ngOnChanges() {
  }
  isSubmited
  filterTerm = ''
  isKuwaitiVehiclePopupOpen = false;
  kVehicles
  plateNumber
  vehicleType

  @Input() isModal: boolean = false;
  navigationUrl

  vehicleKuwaitiForm = this.fb.group({  //mainformgroupName
    ImportVehiclePlate: this.fb.group({ //formgroupName
      PlateNumber: ['', [Validators.required]] //formControlName
    }),
    ImportGdc2moiMovementInformation: this.fb.group({
      PlateNumber: ['']
    }),
    ImportVehicleStaticInformation: this.fb.group({
      VehicleIdentificationNumber: ['']
    })
  });
  get PlateNumberKuwaiti() {
    return this.vehicleKuwaitiForm.get('ImportVehiclePlate').get('PlateNumber')
  }
  async onVehicleSubmit(): Promise<void> {
    this.isSubmited = true;

    const plateNumber = this.PlateNumberKuwaiti?.value?.trim();
    if (!plateNumber) {
      this.isSubmited = false;
      this.sharedService.presentEmptyToast();
      return;
    }

    this.vehicleService.getVehicleData(environment.kuwaitiVehicleList, this.vehicleKuwaitiForm.value).pipe(
      switchMap((vehicleRSAE: any) => {
        if (!vehicleRSAE) {
          this.sharedService.presentToast("لا توجد مركبة مطابقة للبحث");
          return of(null);
        }
        // Handle single vehicle (not an array)
        if (vehicleRSAE?.ExportGroup?.row?.length == 1) {
          const selecedvehicle: RSAE_Row = vehicleRSAE.ExportGroup.row[0]
          const vehType = vehicleRSAE?.ExportIndicatorMainWorkSet?.VehType;
          const vin = selecedvehicle?.ExportGrpVehicleStaticInformation?.VehicleIdentificationNumber;
          const ownerId = selecedvehicle?.ExportGrpVehicleOwnerRegistration?.Identifier;

          return this.vehicleService.get_RSAH_VechileIndicators(vehType, vin, ownerId, "", "", "").pipe(
            switchMap((indicatorResult: any) => {
              if (!indicatorResult) return of(null);

              const getOwner = !this.isModal;
              return this.vehicleService.set_KuwaitiVehicleInfromation(
                selecedvehicle,
                indicatorResult,
                vehicleRSAE?.ExportVehiclePlate?.PlateNumber,
                vehType,
                false,
                getOwner
              );
            }),
            tap((vehicleInfo: any) => {
              if (vehicleInfo) {
                this.vehicleService.SelectedVehicleSignal.set(vehicleInfo);
                this.router.navigate([this.navigationUrl]);
              }
            })
          );
        }

        // Handle multiple vehicles
        else if (vehicleRSAE?.ExportGroup?.row?.length > 1) {
          const vehType = vehicleRSAE?.ExportIndicatorMainWorkSet?.VehType?.trim();

          if (!this.isModal) {
            this.vehicleService.set_VehiclesList(vehType, vehicleRSAE, "", "")
            this.router.navigate(['/kuwaiti-list']);
          } else {
            this.vehicleType = vehType;
            this.kVehicles = vehicleRSAE?.ExportGroup?.row;
            this.plateNumber = vehicleRSAE?.ExportVehiclePlate?.PlateNumber;
            this.isKuwaitiVehiclePopupOpen = true;
          }
          return of(null);
        }

        // No matching vehicle
        this.sharedService.presentToast("لا توجد مركبة مطابقة للبحث");
        return of(null);
      }),
      finalize(() => this.isSubmited = false)
    ).subscribe();
  }

  onWillDismiss() {
    this.isKuwaitiVehiclePopupOpen = false;
  }
  digitsOnly(event: { charCode: any; }) {
    return this.sharedService.digitsOnly(event);
  }



}
