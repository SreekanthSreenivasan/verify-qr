import { Injectable, signal } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { catchError, filter, map, switchMap, tap } from 'rxjs/operators';
import { ToastController } from '@ionic/angular';
import { RSAE, RSAE_Row, RSAF_row, RSAG, RSAH, RSAJ, vechicles_List, Vehicle } from 'src/app//models/vehicle';
import { Observable, of } from 'rxjs';
import { personList } from 'src/app/models/person';
import { FormBuilder } from '@angular/forms';
import { JwtService } from './jwt.service';
import { LoginService } from './login.service';
import { SharedService } from './shared-service.service';
import { PersonService } from './person.service';
import { Router } from '@angular/router';
import { ViolationService } from './violation.service';

@Injectable({
  providedIn: 'root'
})
export class VehicleService {

  constructor(private http: HttpClient, private toastController: ToastController,
    public formBuilder: FormBuilder, private _sharedService: SharedService
    , private jwtService: JwtService, private personService: PersonService,
    private router: Router) { }

  SelectedVehicleSignal = signal<Vehicle>(null); // Selected vechicle is the object of vechicle_info page
  VehiclesListSignal = signal<any>(null);
  latestViolationsSignal = signal<any>(null);
  //==============================================================================
  getVehicleData(path, form) {
    return this.jwtService.callbackend(path, form).pipe();
  }
  //===================================================================


  clearAllSubjectVehicle() {
    this.SelectedVehicleSignal.set(null)
    this.VehiclesListSignal.set(null)
    this.latestViolationsSignal.set(null)
  }

  //====================================================================

  public set_VehiclesList(Typevalue: string, list: any, _ForeignPlateCategory, _ForeignPlateCode) {
    let newlist = new vechicles_List();
    newlist.VehicleType = Typevalue;
    newlist.Vehicles_List = list
    newlist.ForeignPlateCategory = _ForeignPlateCategory
    newlist.ForeignPlateCode = _ForeignPlateCode
    this.VehiclesListSignal.set(newlist)

  }

  //====================================================================
  ViolationList
  getviolationTypesList() {

    let ViolationTypeForm = this.formBuilder.group({
      RasedListViolationTypesImport: this.formBuilder.group({
        ImportStartViolationType: this.formBuilder.group({
          Code: [''],
        })
      })
    });
    this.ViolationList = this.getVehicleData(environment.violationTypesList, ViolationTypeForm.value)

    return this.ViolationList

  }
  //==========================================================================================================================

  public set_vehicleRSAJ(selectedKuwaitiVehicle: RSAJ, RSAH: RSAH, plateNo: string, VehType: string, isViolatedVehicle, getOwnerDetails) {
    let vehicle_obj: Vehicle = new Vehicle();

    // if it's diplomatic vechicle the CdCode is sent in NewplateCode (we save it in platecharcter) from backend 
    if (selectedKuwaitiVehicle?.ExportPlatePurposeType?.Code == "21") {
      vehicle_obj.VehicleInfo.plateChracter = "0"
      vehicle_obj.VehicleInfo.NumberCode = selectedKuwaitiVehicle?.ExportVehiclePlate?.NewPlateCode
    }
    else {
      vehicle_obj.VehicleInfo.plateChracter = selectedKuwaitiVehicle?.ExportVehiclePlate?.NewPlateCode
      vehicle_obj.VehicleInfo.NumberCode = "0"
    }
    vehicle_obj.VehicleInfo.GovernorateCode = ""
    vehicle_obj.VehicleInfo.plateNumber = plateNo;
    vehicle_obj.VehicleInfo.purposeCode = selectedKuwaitiVehicle?.ExportPlatePurposeType?.Code;
    vehicle_obj.VehicleInfo.platePurposeDescription = selectedKuwaitiVehicle?.ExportPlatePurposeType?.Description;
    vehicle_obj.VehicleInfo.platePurposeType = selectedKuwaitiVehicle?.ExportVehiclePlate?.Type;
    vehicle_obj.VehicleInfo.VehicleIdNumber = selectedKuwaitiVehicle?.ExportVehicleStaticInformation?.VehicleIdentificationNumber;
    vehicle_obj.VehicleInfo.vehicleModel = selectedKuwaitiVehicle?.ExportVehicleType?.Model;
    vehicle_obj.VehicleInfo.vehicleMake = selectedKuwaitiVehicle?.ExportVehicleType?.Make;
    vehicle_obj.VehicleInfo.Color = selectedKuwaitiVehicle?.ExportVehicleStaticInformation?.MajorColor;
    vehicle_obj.VehicleInfo.MinorColor = selectedKuwaitiVehicle?.ExportVehicleStaticInformation?.MinorColor;
    vehicle_obj.VehicleInfo.ThirdColor = selectedKuwaitiVehicle?.ExportVehicleStaticInformation?.ThirdColor;
    vehicle_obj.VehicleInfo.yearOfManufacture = selectedKuwaitiVehicle?.ExportVehicleStaticInformation?.YearOfManufacture;

    vehicle_obj.VehicleInfo.vehicleStatus = selectedKuwaitiVehicle?.ExportVehicleOwnerRegistration?.Status
    vehicle_obj.VehicleInfo.VehicleType = VehType;
    vehicle_obj.VehicleInfo.violatedVehicle = isViolatedVehicle;

    return this.setVeichleDetails(vehicle_obj, RSAH, getOwnerDetails)
  }


  public set_KuwaitiVehicleInfromation(selectedKuwaitiVehicle: RSAE_Row, RSAH: RSAH, plateNo: string, VehType: string, isViolatedVehicle, getOwnerDetails) {
    let vehicle_obj: Vehicle = new Vehicle();

    // if it's diplomatic vechicle the CdCode is sent in NewplateCode (we save it in platecharcter) from backend 
    if (selectedKuwaitiVehicle?.ExportGrpPlatePurposeType?.Code == "21") {
      vehicle_obj.VehicleInfo.plateChracter = "0"
      vehicle_obj.VehicleInfo.NumberCode = selectedKuwaitiVehicle?.ExportGrpVehiclePlate?.NewPlateCode
    }
    else {
      vehicle_obj.VehicleInfo.plateChracter = selectedKuwaitiVehicle?.ExportGrpVehiclePlate?.NewPlateCode
      vehicle_obj.VehicleInfo.NumberCode = "0"
    }
    vehicle_obj.VehicleInfo.GovernorateCode = ""
    vehicle_obj.VehicleInfo.plateNumber = plateNo;
    vehicle_obj.VehicleInfo.purposeCode = selectedKuwaitiVehicle?.ExportGrpPlatePurposeType?.Code;
    vehicle_obj.VehicleInfo.platePurposeDescription = selectedKuwaitiVehicle?.ExportGrpPlatePurposeType?.Description;
    vehicle_obj.VehicleInfo.platePurposeType = selectedKuwaitiVehicle?.ExportGrpVehiclePlate?.Type;
    vehicle_obj.VehicleInfo.VehicleIdNumber = selectedKuwaitiVehicle?.ExportGrpVehicleStaticInformation?.VehicleIdentificationNumber;
    vehicle_obj.VehicleInfo.vehicleModel = selectedKuwaitiVehicle?.ExportGrpVehicleType?.Model;
    vehicle_obj.VehicleInfo.vehicleMake = selectedKuwaitiVehicle?.ExportGrpVehicleType?.Make;
    vehicle_obj.VehicleInfo.Color = selectedKuwaitiVehicle?.ExportGrpVehicleStaticInformation?.MajorColor;
    vehicle_obj.VehicleInfo.MinorColor = selectedKuwaitiVehicle?.ExportGrpVehicleStaticInformation?.MinorColor;
    vehicle_obj.VehicleInfo.ThirdColor = selectedKuwaitiVehicle?.ExportGrpVehicleStaticInformation?.ThirdColor;
    vehicle_obj.VehicleInfo.yearOfManufacture = selectedKuwaitiVehicle?.ExportGrpVehicleStaticInformation?.YearOfManufacture;

    vehicle_obj.VehicleInfo.vehicleStatus = selectedKuwaitiVehicle?.ExportGrpVehicleOwnerRegistration?.Status
    vehicle_obj.VehicleInfo.VehicleType = VehType;
    vehicle_obj.VehicleInfo.violatedVehicle = isViolatedVehicle;

    return this.setVeichleDetails(vehicle_obj, RSAH, getOwnerDetails)
  }



  public set_ForeignerVehicleInfromation(selectedVehicle: RSAF_row, _RSAH: RSAH, VehType: string, isViolatedVehicle, PlateCountryCode, ForeignPlateCategory, ForeignPlateCode, getOwnerDetails) {
    let vehicle_obj: Vehicle = new Vehicle();

    vehicle_obj.VehicleInfo.MoiIdentifier = selectedVehicle.ExportGrpGdc2moiMovementInformation?.MoiIdentifier
    vehicle_obj.VehicleInfo.DataVersion = selectedVehicle.ExportGrpGdc2moiMovementInformation?.DataVersion
    vehicle_obj.VehicleInfo.ForeignPlateNumber = selectedVehicle.ExportGrpGdc2moiMovementInformation?.PlateNumber

    vehicle_obj.VehicleInfo.ForeignPlateCountryCode = PlateCountryCode
    vehicle_obj.VehicleInfo.ForeignPlateCategory = ForeignPlateCategory
    vehicle_obj.VehicleInfo.ForeignPlateCode = ForeignPlateCode
    vehicle_obj.VehicleInfo.ForeignPlateCharacters = selectedVehicle?.ExportGrpEnglishViolationDetails?.ForeignPlateCharacters

    vehicle_obj.VehicleInfo.VehicleIdNumber = selectedVehicle?.ExportGrpGdc2moiMovementInformation?.VehicleIdNumber;
    vehicle_obj.VehicleInfo.vehicleModel = selectedVehicle?.ExportGrpGdc2moiMovementInformation?.Model;
    vehicle_obj.VehicleInfo.vehicleMake = selectedVehicle?.ExportGrpGdc2moiMake?.CustomsText;
    vehicle_obj.VehicleInfo.Color = selectedVehicle?.ExportGrpGdc2moiColor?.CustomsText;
    vehicle_obj.VehicleInfo.yearOfManufacture = selectedVehicle?.ExportGrpGdc2moiMovementInformation?.YearOfManufacture;
    vehicle_obj.VehicleInfo.VehicleType = VehType;
    vehicle_obj.VehicleInfo.country = selectedVehicle?.ExportGrpGdc2moiCountry?.CustomsText;
    vehicle_obj.VehicleInfo.violatedVehicle = isViolatedVehicle;

    vehicle_obj.VehicleInfo.DriverIdNumber = selectedVehicle?.ExportGrpGdc2moiMovementInformation?.DriverIdNumber
    vehicle_obj.VehicleInfo.DriverIdType = selectedVehicle?.ExportGrpGdc2moiMovementInformation?.DriverIdType

    vehicle_obj.VehicleInfo.MovementDate = selectedVehicle?.ExportGrpGdc2moiMovementInformation?.MovementDate
    vehicle_obj.VehicleInfo.MovementTime = selectedVehicle?.ExportGrpGdc2moiMovementInformation?.MovementTime
    vehicle_obj.VehicleInfo.MovementType = selectedVehicle?.ExportGrpGdc2moiMovementInformation?.MovementType
    vehicle_obj.VehicleInfo.MovementBorder = selectedVehicle?.ExportGrpGdc2moiBorder?.CustomsText


    return this.setVeichleDetails(vehicle_obj, _RSAH, getOwnerDetails)
  }




  public set_VehicleInfromation_byVIN(selectedVehicle: RSAG, _RSAH: RSAH, isViolatedVehicle, getOwnerDetails) {
    let vehicle_obj: Vehicle = new Vehicle();
    vehicle_obj.VehicleInfo.VehicleType = selectedVehicle.ExportIndicatorMainWorkSet.VehType.trim();
    switch (vehicle_obj.VehicleInfo.VehicleType) {
      case 'K': {
        vehicle_obj.VehicleInfo.plateChracter = selectedVehicle?.ExportVehiclePlate?.NewPlateCode;
        vehicle_obj.VehicleInfo.plateNumber = selectedVehicle?.ExportVehiclePlate?.PlateNumber;
        vehicle_obj.VehicleInfo.purposeCode = selectedVehicle?.ExportPlatePurposeType?.Code.trim();       //Missing
        vehicle_obj.VehicleInfo.GovernorateCode = selectedVehicle?.ExportVehiclePlate?.GovernorateCode?.trim()
        vehicle_obj.VehicleInfo.platePurposeDescription = selectedVehicle?.ExportPlatePurposeType?.Description.trim(); //Missing
        vehicle_obj.VehicleInfo.platePurposeType = selectedVehicle?.ExportVehiclePlate?.Type; //Missing
        vehicle_obj.VehicleInfo.VehicleIdNumber = selectedVehicle?.ExportVehicleStaticInformation?.VehicleIdentificationNumber.trim();
        vehicle_obj.VehicleInfo.vehicleModel = selectedVehicle?.ExportVehicleType?.Model;
        vehicle_obj.VehicleInfo.vehicleMake = selectedVehicle?.ExportVehicleType?.Make;
        vehicle_obj.VehicleInfo.Color = selectedVehicle?.ExportVehicleStaticInformation?.MajorColor.trim();
        vehicle_obj.VehicleInfo.MinorColor = selectedVehicle?.ExportVehicleStaticInformation?.MinorColor;
        vehicle_obj.VehicleInfo.ThirdColor = selectedVehicle?.ExportVehicleStaticInformation?.ThirdColor;
        vehicle_obj.VehicleInfo.yearOfManufacture = selectedVehicle?.ExportVehicleStaticInformation?.YearOfManufacture;
        vehicle_obj.VehicleInfo.vehicleStatus = selectedVehicle?.ExportVehicleOwnerRegistration?.Status
        break;
      }
      case 'F': {
        vehicle_obj.VehicleInfo.plateChracter = selectedVehicle?.ExportGdc2moiMovementInformation?.PlateCharacters;
        vehicle_obj.VehicleInfo.plateNumber = selectedVehicle?.ExportGdc2moiMovementInformation?.PlateNumber;
        vehicle_obj.VehicleInfo.purposeCode = "";//Missing
        vehicle_obj.VehicleInfo.platePurposeType = ""//Missing
        vehicle_obj.VehicleInfo.platePurposeDescription = ""
        vehicle_obj.VehicleInfo.VehicleIdNumber = selectedVehicle?.ExportGdc2moiMovementInformation?.VehicleIdNumber;
        vehicle_obj.VehicleInfo.vehicleModel = selectedVehicle?.ExportGdc2moiMovementInformation?.Model;
        vehicle_obj.VehicleInfo.vehicleMake = selectedVehicle?.ExportGdc2moiMake?.CustomsText;
        vehicle_obj.VehicleInfo.Color = selectedVehicle?.ExportGdc2moiColor?.CustomsText.trim();
        vehicle_obj.VehicleInfo.yearOfManufacture = selectedVehicle?.ExportGdc2moiMovementInformation?.YearOfManufacture.trim();
        break;
      }

    }
    vehicle_obj.VehicleInfo.violatedVehicle = isViolatedVehicle;
    return this.setVeichleDetails(vehicle_obj, _RSAH, getOwnerDetails)
  }


  setVeichleDetails(vehicle_obj: Vehicle, _RSAH: RSAH, getOwner: boolean): Observable<Vehicle> {
    if (vehicle_obj.VehicleInfo.country === "" || vehicle_obj.VehicleInfo.country == null)
      vehicle_obj.VehicleInfo.country = _RSAH?.ExportMainWorkSet?.Country;

    vehicle_obj.VehicleInfo.fullArabicName = _RSAH?.ExportPersonEntry?.ArabicFullName;
    vehicle_obj.VehicleInfo.personNumber = _RSAH?.ExportPersonEntry?.PersonNumber;
    vehicle_obj.VehicleInfo.TowingIndicator = _RSAH?.ExportMainWorkSet?.TowingIndicator;
    vehicle_obj.VehicleInfo.LastEntryTime = _RSAH?.ExportMainWorkSet?.LastEntryTime;
    vehicle_obj.VehicleInfo.LastEntryDate = _RSAH?.ExportMainWorkSet?.LastEntryDate;
    vehicle_obj.VehicleInfo.LastEntryPort = _RSAH?.ExportMainWorkSet?.EntryPort;
    vehicle_obj.VehicleInfo.LastExitTime = _RSAH?.ExportMainWorkSet?.LastExitTime;
    vehicle_obj.VehicleInfo.LastExitDate = _RSAH?.ExportMainWorkSet?.LastExitDate;
    vehicle_obj.VehicleInfo.LastExitPort = _RSAH?.ExportMainWorkSet?.ExitPort;


    vehicle_obj.VehicleIndicatorList = _RSAH?.ExportGroup?.row;

    if (vehicle_obj.VehicleIndicatorList?.length > 0) {
      vehicle_obj.VehicleInfo.bg_color = 'bgYELLOW'
      vehicle_obj.VehicleIndicatorList?.filter((element: any) => {
        if (element?.ExportGrpIefSupplied.Select.trim() === "R") {
          vehicle_obj.VehicleInfo.bg_color = 'bgRED'
          return
        }
      })
    }
    else { vehicle_obj.VehicleInfo.bg_color = 'bgGreen' }


    if (getOwner) {
      if (vehicle_obj.VehicleInfo.VehicleType == 'K' && vehicle_obj.VehicleInfo.personNumber && (vehicle_obj.VehicleInfo.personNumber != '' && vehicle_obj.VehicleInfo.personNumber != '0')) {
        return this.getOwner(vehicle_obj.VehicleInfo.personNumber, vehicle_obj).pipe()
      }

      else if (vehicle_obj.VehicleInfo.VehicleType == 'F') {
        if (vehicle_obj?.VehicleInfo?.DriverIdType == "رقم الهوية") {
          return this.getGCCOwner(vehicle_obj).pipe()
        }
        else {
          return this.getGCCOwnerbyPassportNumber(vehicle_obj, vehicle_obj?.VehicleInfo?.DriverIdNumber)
        }
      }
      else {
        return of(vehicle_obj);
      }
    }
    else {
      return of(vehicle_obj);
    }
  }


  getOwner(personNumber: string, vehicle_obj: any) {
    const personRasedForm = {
      ImportPermanentPerson: {
        NationalNumber: personNumber,
        CivilIdNumber: ""
      },
      ImportIdNumber: { Number: "" },
      ImportRequestForSearch: { GccCountryCode: "" },
      ImportAlienPassport: {
        PassportNo: ""
      },
    };

    return this.personService.getPerson(personRasedForm).pipe(
      switchMap((personResult: any) => {
        if (personResult) {
          // Fetch person indicators
          return this.personService.getPersonIndicators(personResult).pipe(
            switchMap((person) => {
              // Assign owner details
              vehicle_obj.VehicleInfo.owner = person;

              const civilId = personResult?.PersonDetails?.CivilId;
              if (civilId && civilId !== '0') {
                // Check disabled parking permit
                return this.personService
                  .check_DisabledParking_permit(civilId)
                  .pipe(
                    map((disabledPermit) => {
                      vehicle_obj.VehicleInfo.Disabled_parking_permit = disabledPermit;
                      return vehicle_obj;
                    })
                  );
              } else {
                // No need to check disabled parking permit
                return of(vehicle_obj);
              }
            })
          );
        } else {
          // Return empty vehicle object if no personResult
          return of(vehicle_obj);
        }
      })
    );
  }

  getGCCOwner(vehicle_obj) {
    console.log("v", vehicle_obj)
    const gcc_countries = [
      { key: 'sa', value: 'السعودية' },
      { key: 'ae', value: 'الامارات' },
      { key: 'ae', value: 'الإمارات' },
      { key: 'bh', value: 'البحرين' },
      { key: 'om', value: "سلطنة عمان" },
      { key: 'qa', value: 'قطر' }
    ]
    const countryValue = vehicle_obj?.VehicleInfo?.country?.trim() ?? '';

    const con_code = gcc_countries.find(
      x => x.value === countryValue
    );
    const personRasedForm = {
      ImportPermanentPerson: {
        NationalNumber: "",
        CivilIdNumber: ""
      },
      ImportIdNumber: { Number: vehicle_obj?.VehicleInfo?.DriverIdNumber ?? "" },
      ImportRequestForSearch: { GccCountryCode: con_code?.key ?? "" },
      ImportAlienPassport: {
        PassportNo: ""
      },
    };

    return this.personService.getPerson(personRasedForm).pipe(
      switchMap((personResult: any) => {
        if (personResult) {
          // Fetch person indicators
          return this.personService.getPersonIndicators(personResult).pipe(
            map((person) => {
              vehicle_obj.VehicleInfo.owner = person;
              return vehicle_obj;
            })
          );
        } else {
          // Return empty vehicle object if no personResult
          return of(vehicle_obj);
        }
      })
    );
  }

  getGCCOwnerbyPassportNumber(vehicle_obj, passportNo: string) {
    let personPassportForm = {
      ImportAlienPassport: {
        PassportNo: passportNo,
      },
    };
    return this.personService.getPersonData(
      environment.personPassportDetails,
      personPassportForm,
    ).pipe(map((RSABResult: any) => {
      if (RSABResult != null) {
        let pList = []
        RSABResult?.ExportList?.row?.forEach((p) => {
          if (p.ExportLsPersonEntry.PersonType == '1' && p.ExportLsPersonEntry.Nationlity == vehicle_obj?.VehicleInfo?.country) {
            let newPerson = new personList();
            newPerson.civilID = p.ExportLsPersonEntry?.CivilId;
            newPerson.personNumber = p.ExportLsPersonEntry?.PersonNumber;
            newPerson.personName = p.ExportLsPersonEntry?.ArabicFullName;
            newPerson.nationlity = p.ExportLsPersonEntry?.Nationlity;
            newPerson.birthdate = p.ExportLsPersonEntry?.BirthDate;
            newPerson.sex = p.ExportLsPersonEntry?.Sex;
            pList.push(newPerson);
          }
        });
        vehicle_obj.VehicleInfo.ownerList = pList
        return vehicle_obj
      }
      else {
        return vehicle_obj;
      }
    }));
  }
  //-----------------------------------------------------------------------------------------------------------------------------
  public get_RSAH_VechileIndicators(VehicleType, _VehicleIdNumber, _DriverIdNumber, _PlateNumber, _PlateCharacters, _CountryCode) {
    let vehicleDetailForm = {
      ImportVehicleTypeIefSupplied: {
        Select: VehicleType
      },
      ImportGdc2moiMovementInformation: {
        VehicleIdNumber: _VehicleIdNumber,
        DriverIdNumber: _DriverIdNumber,
        PlateNumber: _PlateNumber,
        PlateCharacters: _PlateCharacters

      },
      ImportGdc2moiCountry: {
        CustomsText: _CountryCode
      }
    };
    return this.getVehicleData(environment.vehicleListIndicator, vehicleDetailForm).pipe();
  }


  //-------------------------------------------------------------------------------------------------------------------------------
  getIndicatorListDetails(VehicleType, VehicleIdNumber, CategoryName) {
    let indicatorListDetailsForm =
    {
      ImportVehicleTypeIefSupplied: {
        Select: VehicleType
      },
      ImportGdc2moiMovementInformation: {
        VehicleIdNumber: VehicleIdNumber
      },
      ImportMainWorkSet: {
        CategoryName: CategoryName
      },
    };


    return this.getVehicleData(environment.vehicleListIndicatorDetails, indicatorListDetailsForm).pipe()
  }

  checkExitStateType(result) {

    if (result != null) {
      return;
    } else {
      this._sharedService.presentToast(result.attributes.exitState);
      return result;
    }
  }

  searchByVinNumber(vinNoForm, goToUrl, getOwnerDetails) {
    return this.getVehicleData(environment.vehicleDetailsByVin, vinNoForm).pipe(switchMap((RSAG: any) => {
      if (RSAG != null && RSAG?.ExportWebServiceResponse?.ReturnCode == 1) {
        //check if vehicle is Kuwaiti to get values from driverID from OwnerRegistration and vehicle Id from StaticInformation
        let driverID;
        let vehicleID;
        let vehicleType = RSAG?.ExportIndicatorMainWorkSet?.VehType;
        if (vehicleType != null && vehicleType != '' && vehicleType == 'K') {
          driverID = RSAG?.ExportVehicleOwnerRegistration?.Identifier;
          vehicleID = RSAG?.ExportVehicleStaticInformation?.VehicleIdentificationNumber;
          return this.get_RSAH_VechileIndicators(vehicleType, vehicleID, driverID, "", "", "")
            .pipe(map((IndicatorResult: any) => {
              if (IndicatorResult &&
                (IndicatorResult.ExportWebServiceResponse?.ReturnCode in ['1', '110', '116']
                )) {

                this.set_VehicleInfromation_byVIN(RSAG, IndicatorResult, false, getOwnerDetails).subscribe(res => {
                  this.SelectedVehicleSignal.set(res)
                  this.router.navigate([goToUrl]);
                })
                return true
              }
            }))
        }
        return of(false)
      }
      else {
        this._sharedService.translate_ErrorMessage(RSAG?.ExportWebServiceResponse?.ReturnCode, RSAG?.ExportWebServiceResponse?.ReturnMessage).subscribe(errMsg => {
          this._sharedService.presentToast(errMsg)
        })
        return of(false)
      }
    }))
  }

  //===========================================================
  getLast24hr_violations(vehicle): Observable<any> {
    if (vehicle?.VehicleInfo?.plateChracter != '0' || vehicle?.VehicleInfo?.plateChracter != '00') {
      var date = new Date();


      let yesterday = new Date(date.setDate(date.getDate() - 1));
      let form = {
        "RequestPlate": {
          "Type": vehicle?.VehicleInfo?.platePurposeType,
          "PlateNumber": vehicle?.VehicleInfo?.plateNumber,
          "NumberCode": vehicle?.VehicleInfo?.NumberCode,
          "PurposeCode": vehicle?.VehicleInfo?.purposeCode,
          "GovernorateCode": vehicle?.VehicleInfo?.GovernorateCode,
          "NewPlateCode": vehicle?.VehicleInfo?.plateChracter
        }
      }


      let latestViolationList = []
      return this.getVehicleData(environment.ListViolationsByPlateNum, form).pipe(map((listResult: any) => {
        listResult?.ExportGroupViolationsList?.row.forEach(element => {

          let DateHappened = element?.ExportGrpKuwaitViolationDetails?.DateHappened?.split('-')
          let TimeHappened = element?.ExportGrpKuwaitViolationDetails?.TimeHappened?.split(':')
          let violationDate = new Date(DateHappened[0], DateHappened[1] - 1, DateHappened[2], TimeHappened[0], TimeHappened[1], TimeHappened[2])
          if (violationDate.getTime() >= yesterday.getTime()) {
            latestViolationList.push(element)
          }
        });
        return latestViolationList
      }))
    }
  }


  getAutomatedScanningData(path, form) {
    return this.jwtService.callbackend(path, form).pipe();
  }
}
