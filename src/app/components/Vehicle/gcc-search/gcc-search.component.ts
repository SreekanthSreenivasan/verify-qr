import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { catchError, EMPTY, finalize, switchMap, tap } from 'rxjs';
import { GCCCountries } from 'src/app/models/GCCCountries';
import { GCCCountry } from 'src/app/models/foreignVehicle';
import { PlateCategory } from 'src/app/models/plateCategories';
import { RSAF_row } from 'src/app/models/vehicle';
import { SharedService } from 'src/app/services/shared-service.service';
import { VehicleService } from 'src/app/services/vehicle.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-gcc-search',
  templateUrl: './gcc-search.component.html',
  styleUrls: ['./gcc-search.component.scss'],
  standalone: false
})
export class GccSearchComponent implements OnInit {
  vehicleForeignerForm = this._fb.group({
    ImportGdc2moiMovementInformation: this._fb.group({
      PlateNumber: ["", [Validators.required]],
      MovementDate: [""],
      MovementTime: [""]

    }),
    ImportViolationDetails: this._fb.group({
      PlateCountryCode: ["", [Validators.required]],
      ForeignPlateCategory: [""],
      ForeignPlateCode: [""],
      ForeignPlateCharacters: [""]
    })
  });
  @Input() goToUrl: string = ''
  @Input() listGoTo = ""
  isListVehiclePopupOpen = false
  modalVehicleList = []
  filterTerm = ''


  constructor(private _fb: FormBuilder, private _vehicleService: VehicleService, private router: Router, private _sharedService: SharedService) { }
  foreignPlateCategories: any
  countries: GCCCountry[] = GCCCountries.GCCList;
  foreignPlateCodes = [];
  isSubmited = false
  countryLabel = ""
  categoryLabel = ""
  plateCodeLabel = ""

  isCountryModalOpen = false
  isCategoryModalOpen = false
  isPlateCodeModalOpen = false


  openCountryModal() {
    this.isCountryModalOpen = true
  }

  openPlateCode() {
    if (this.foreignPlateCodes?.length > 0)
      this.isPlateCodeModalOpen = true
  }

  getPlateCategory(PlateCountryCode, PlateCountryNameAr) {

    // ====================
    this.categoryLabel = ''
    this.plateCodeLabel = ''
    this.foreignPlateCategories = null
    this.vehicleForeignerForm.get('ImportViolationDetails').get('ForeignPlateCategory').setValue("");
    this.vehicleForeignerForm.get('ImportViolationDetails').get('ForeignPlateCode').setValue("");

    // ====================

    this.countryLabel = PlateCountryNameAr

    this.foreignPlateCategories = this.countries.filter(country => country.PlateCountryCode == PlateCountryCode)[0]?.['ForeignPlateCategory'];
    this.vehicleForeignerForm.get('ImportViolationDetails').get('PlateCountryCode').setValue(PlateCountryCode?.toString());
    this.isCountryModalOpen = false;
  }
  selectCategory(selectedCategoryCode, Type, color) {
    this.categoryLabel = Type + " " + color;
    this.vehicleForeignerForm.get('ImportViolationDetails').get('ForeignPlateCategory').setValue(selectedCategoryCode?.toString());
    let PlateCountryCode = this.vehicleForeignerForm.get('ImportViolationDetails').get('PlateCountryCode').value
    console.log("PlateCountryCode", PlateCountryCode)
    if (PlateCountryCode in ['5', '6', '7', '8', '9', '10', '11']) {
      this.foreignPlateCodes = this.countries.find(country => country.PlateCountryCode.toString() == PlateCountryCode).ForeignPlateCategory.find(category => category.Code == selectedCategoryCode)?.Details
    }
    if (PlateCountryCode == '4') {
      let colorCode = this.countries.find(country => country.PlateCountryCode.toString() == PlateCountryCode).ForeignPlateCategory.find(category => category.Code == selectedCategoryCode)?.Details
      console.log("colorCode", colorCode)
      this.vehicleForeignerForm.get('ImportViolationDetails').get('ForeignPlateCode').setValue(colorCode[0]?.plateCodeColor?.toString());
    }
    this.isCategoryModalOpen = false;
  }

  selectUAEPlateCode(code, color) {
    this.plateCodeLabel = color;
    this.vehicleForeignerForm.get('ImportViolationDetails').get('ForeignPlateCode').setValue(code?.toString());
    this.isPlateCodeModalOpen = false;
  }
  ngOnInit() {
  }

  onForeignerSubmit() {
    this.isSubmited = true;
    if (this.vehicleForeignerForm?.valid) {
      const formData = this.vehicleForeignerForm.value;
      this._vehicleService.getVehicleData(environment.foreignVehicleList, formData)
        .pipe(
          switchMap((RSAF: any) => {
            if (!RSAF || !RSAF.ExportGroup) {
              this._sharedService.presentToast("لا توجد مركبة مطابقة للبحث");
              this.isSubmited = false;
              return EMPTY;
            }
            // Single vehicle
            if (RSAF?.ExportGroup?.row?.length === 1) {
              const selectedVehicle = RSAF.ExportGroup.row[0];

              const CountryCode = this.vehicleForeignerForm.get('ImportViolationDetails')?.get('PlateCountryCode')?.value;
              const platecharcter = this.vehicleForeignerForm.get('ImportViolationDetails')?.get('ForeignPlateCharacters')?.value;
              const plateNo = this.vehicleForeignerForm.get('ImportGdc2moiMovementInformation')?.get('PlateNumber')?.value;

              return this._vehicleService.get_RSAH_VechileIndicators(
                RSAF?.ExportMainWorkSet?.VehType,
                "", "", plateNo, platecharcter, CountryCode
              ).pipe(
                switchMap((RSAH: any) => {
                  const getOwner = (this.goToUrl === '/vehicle-profile');

                  return this._vehicleService.set_ForeignerVehicleInfromation(
                    selectedVehicle,
                    RSAH,
                    RSAF?.ExportMainWorkSet?.VehType,
                    false,
                    RSAF?.ExportViolationDetails?.PlateCountryCode,
                    RSAF?.ExportViolationDetails?.ForeignPlateCategory,
                    RSAF?.ExportViolationDetails?.ForeignPlateCode,
                    getOwner
                  );
                }),
                tap((res: any) => {
                  this._vehicleService.SelectedVehicleSignal.set(res);
                  this.router.navigate([this.goToUrl]);
                })
              );
            }
            // Multiple vehicles
            else {
              const ForeignPlateCategory = this.vehicleForeignerForm.get('ImportViolationDetails')?.get('ForeignPlateCategory')?.value;
              const ForeignPlateCode = this.vehicleForeignerForm.get('ImportViolationDetails')?.get('ForeignPlateCode')?.value;

              if (this.listGoTo !== 'modal') {
                this._vehicleService.set_VehiclesList(
                  RSAF?.ExportMainWorkSet?.VehType,
                  RSAF?.ExportGroup?.row,
                  ForeignPlateCategory,
                  ForeignPlateCode
                );
                this.router.navigate(['/gcc-vehicle-list']);
              } else {
                this.modalVehicleList = RSAF?.ExportGroup?.row;
                this.isListVehiclePopupOpen = true;
              }

              return EMPTY;
            }
          }),
          finalize(() => {
            console.log("Submission completed");
            this.isSubmited = false;
          }),
          catchError(error => {
            console.error("Error during submission:", error);
            this._sharedService.presentToast("حدث خطأ أثناء البحث في المركبات الخليجية ");
            this.isSubmited = false;
            return EMPTY;
          })
        )
        .subscribe();
    } else {
      this._sharedService.presentEmptyToast();
      this.isSubmited = false;
    }
  }

  digitsOnly(event: { charCode: any; }) {
    return this._sharedService.digitsOnly(event);
  }

  clearCountry() {
    this.countryLabel = ''
    this.categoryLabel = ''
    this.plateCodeLabel = ''
    this.foreignPlateCategories = null
    this.vehicleForeignerForm.get('ImportViolationDetails').get('PlateCountryCode').setValue("");
    this.vehicleForeignerForm.get('ImportViolationDetails').get('ForeignPlateCategory').setValue("");
    this.vehicleForeignerForm.get('ImportViolationDetails').get('ForeignPlateCode').setValue("");
    this.vehicleForeignerForm.get('ImportViolationDetails').get('ForeignPlateCharacters').setValue("");
  }

  openCategory() {
    if (this.foreignPlateCategories?.length > 0)
      this.isCategoryModalOpen = true;
    else
      this._sharedService.presentToast("اختر الدولة")
  }

  isUAECounty() {
    let PlateCountryCode = this.vehicleForeignerForm.get('ImportViolationDetails').get('PlateCountryCode').value
    return ['5', '6', '7', '8', '9', '10', '11'].indexOf(PlateCountryCode?.toString()) > -1

  }

  isOmanCounty() {
    let PlateCountryCode = this.vehicleForeignerForm.get('ImportViolationDetails').get('PlateCountryCode').value
    return PlateCountryCode == '4'

  }

  filterChanged(e) {
    this.filterTerm = e
  }

  onlyEnglish(event: Event): void {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^a-zA-Z]/g, '');
  }
}
