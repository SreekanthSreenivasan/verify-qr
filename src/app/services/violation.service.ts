import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { catchError, exhaustMap, map, Observable, of, race, switchMap, tap } from 'rxjs';
import { Person } from '../models/person';
import { Vehicle } from '../models/vehicle';
import { RasedLocation, ViolationResult, ViolationsDisplay, ViolationsList_obj } from '../models/violation';

import { JwtService } from './jwt.service';
import { environment } from 'src/environments/environment';
import { SharedService } from './shared-service.service';
import { PersonService } from './person.service';
import { VehicleService } from './vehicle.service';
import { isPlatform } from '@ionic/angular';
import { LoaderService } from './loader.service';
import { ListLoadingComponent } from '../components/loading/list-loading/list-loading.component';
import { format } from 'date-fns';

@Injectable({
  providedIn: 'root'
})
export class ViolationService {

  constructor(
    private loaderService: LoaderService,
    private jwtService: JwtService,
    private router: Router,
    private sharedService: SharedService,
    private personService: PersonService,
    private vehicleService: VehicleService) { }

  vioaltionImagesSignal = signal<any | null>(null);
  selectedLocationSignal = signal<RasedLocation | null>(null);
  ViolationformSignal = signal<any | null>(null);


  VioationResultSignal = signal<any | null>(null);

  listViolationsSignal = signal<any | null>(null);





  public set_VioationResult(ticketTime: string, ticketDate: string, ticketNumber: string, violationDetails: ViolationsDisplay) {
    let violationResult = new ViolationResult();
    violationResult.ViolationTime = ticketTime;
    violationResult.ViolationDate = ticketDate
    violationResult.ViolationTicketNumber = ticketNumber
    if (violationDetails?.violatorPersonNumber != null && violationDetails?.violatorPersonNumber != '') {
      violationResult.violaterNumber = violationDetails?.violatorPersonNumber
      violationResult.violaterName = violationDetails?.ViolatorArabicFullName

    }
    else {
      violationResult.violaterNumber = violationDetails?.Vehicle.VehicleInfo.personNumber
      violationResult.violaterName = violationDetails?.Vehicle.VehicleInfo.fullArabicName
    }
    this.VioationResultSignal.set(violationResult)
  }
  suspenedhasError(suspendedResult: boolean) {
    let violationResult: ViolationResult = this.VioationResultSignal()
    violationResult.suspendedhasError = suspendedResult
    this.VioationResultSignal.set(violationResult)
  }

  addImaghasError(hasError: boolean) {
    let violationResult: ViolationResult = this.VioationResultSignal()
    violationResult.addImageshasError = hasError
    this.VioationResultSignal.set(violationResult)
  }



  public clearViolationSubjects() {
    this.VioationResultSignal.set(null)
    this.personService.personSignal.set(null)
    this.vehicleService.SelectedVehicleSignal.set(null)
    this.vioaltionImagesSignal.set(null)
    this.selectedLocationSignal.set(null)
    this.ViolationformSignal.set(null)
  }
  public resetViolations() {
    this.VioationResultSignal.set(null)
    this.vioaltionImagesSignal.set(null)
    this.selectedLocationSignal.set(null)
    this.ViolationformSignal.set(null)
  }

  getviolationApi(path, form) {
    return this.jwtService.callbackend(path, form).pipe();
  }


  SetViolationformSubject(violationForm: any, violater: Person, ViolatedVehicle: Vehicle) {
    let violationDetails = new ViolationsDisplay();
    violationDetails.ViolatorArabicFullName = violater?.PersonDetails?.ArabicFullName;
    violationDetails.ViolatorCivilID = violater?.PersonDetails?.CivilId;
    violationDetails.violatorPersonNumber = violater?.PersonDetails?.PersonNumber;
    violationDetails.violatorImg = violater?.personImg
    violationDetails.SuspendLicense_type = violationForm['selectedlic']

    violationDetails.Vehicle = ViolatedVehicle;
    if (ViolatedVehicle) {
      violationDetails.ViolatedVehiclePlateNumber = ViolatedVehicle.VehicleInfo?.plateNumber;
      violationDetails.ViolatedVehicleplateChracter = ViolatedVehicle.VehicleInfo?.plateChracter;
      violationDetails.ViolatedVehiclePlatePurposeDescription = ViolatedVehicle.VehicleInfo?.platePurposeDescription; //نوع الترخيص
      violationDetails.ViolatedVehiclePlatePurposeType = ViolatedVehicle.VehicleInfo?.platePurposeType
      violationDetails.ViolatedVehicleModel = ViolatedVehicle.VehicleInfo?.vehicleModel // النوع
      violationDetails.ViolatedVehicleMake = ViolatedVehicle.VehicleInfo?.vehicleMake// النوع
      violationDetails.ViolatedVehicleColor = ViolatedVehicle.VehicleInfo?.Color// اللون
      violationDetails.ViolatedVehicleYearOfManufacture = ViolatedVehicle?.VehicleInfo.yearOfManufacture
      violationDetails.ViolatedVehicleIndicatorList = ViolatedVehicle?.VehicleIndicatorList;
      violationDetails.NumberCode = ViolatedVehicle.VehicleInfo?.NumberCode;

      //====New============
      violationDetails.DataVersion = ViolatedVehicle.VehicleInfo?.DataVersion;
      violationDetails.MoiIdentifier = ViolatedVehicle.VehicleInfo?.MoiIdentifier
      violationDetails.ForeignPlateNumber = ViolatedVehicle.VehicleInfo.ForeignPlateNumber;
      violationDetails.ForeignPlateCategory = ViolatedVehicle.VehicleInfo?.ForeignPlateCategory
      violationDetails.ForeignPlateCharacters = ViolatedVehicle.VehicleInfo?.ForeignPlateCharacters
      violationDetails.ForeignPlateCode = ViolatedVehicle.VehicleInfo?.ForeignPlateCode
      violationDetails.ForeignPlateCountryCode = ViolatedVehicle.VehicleInfo?.ForeignPlateCountryCode
    }
    violationDetails.Place = violationForm["PlaceOfViolation"];
    violationDetails.PlaceOfViolationFull = violationForm["PlaceOfViolationFull"];
    violationDetails.VehicleSpeed = violationForm["VehicleSpeed"];
    violationDetails.SpeedLimit = violationForm["SpeedLimit"];
    violationDetails.DateHappened = violationForm["DateHappened"];
    violationDetails.TimeHappened = violationForm["TimeHappened"];

    violationDetails.ViolationsList = violationForm["ViolationsList"]
    violationDetails.ReportAttachment = violationForm["ReportAttachment"];;
    violationDetails.DriversLicenseAttachment = violationForm["DriversLicenseAttachment"];
    violationDetails.VehicleLicenseAttachment = violationForm["VehicleLicenseAttachment"];
    violationDetails.VehiclePlatesAttachment = violationForm["VehiclePlatesAttachment"];

    violationDetails.violatorSays = violationForm["violatorSays"];
    violationDetails.SuspendLicense_Comments = ""


    this.ViolationformSignal.set(violationDetails)
  }



  showStatistics(_fromDate, _toDate, _bookYear, _ticketNumber, _command) {

    // let fromDate = _fromDate.getFullYear() + ((_fromDate.getMonth() + 1).toString().padStart(2, "0")) + (_fromDate.getDate().toString().padStart(2, "0"));
    // let toDate = _toDate.getFullYear() + ((_toDate.getMonth() + 1).toString().padStart(2, "0")) + (_toDate.getDate().toString().padStart(2, "0"));

    let statForm =
    {
      "ImportFromFixedPenaltyTicket": {
        "DateHappened": _fromDate
      },

      "ImportToFixedPenaltyTicket": {
        "DateHappened": _toDate
      },
      "ImportNextFixedPenaltyTicket": {
        "BookYear": _bookYear,
        "TicketNumber": _ticketNumber
      },
      "command": _command
    }

    return this.jwtService.callbackend(environment.violationsStat, statForm).pipe()

  }

  inquireViolationImage(bookYear, ticketNumber, bookNumber, publicOrg) {
    let form = {
      "ImportFixedPenaltyTicket": {
        "BookYear": bookYear,
        "TicketNumber": ticketNumber
      },
      "ImportViolationDocument": {
        "BookNumber": bookNumber
      },
      "ImportPublicOrganisation": {
        "Number": publicOrg
      }
    }

    return this.jwtService.callbackend(environment.inquireViolationImages, form).pipe(map((result: any) => {
      if (result && result?.ExportWebServiceResponse?.ReturnCode == 1)
        return result.ExportFixedPenaltyTicketExtend
      else
        return ''
    }))
  }


  violations_byPlateNumber(vehicle) {
    if (vehicle?.VehicleInfo?.plateChracter != '0' || vehicle?.VehicleInfo?.plateChracter != '00') {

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

      return this.getviolationApi(environment.ListViolationsByPlateNum, form).pipe(map((listResult: any) => {
        return listResult
      }))
    }
  }

  getviolationTypesList() {
    // call spical api in the middleware to get the violation types list
    if (isPlatform('capacitor')) {
      this.jwtService.callGetMiddleware(environment.mobileBaseURL + environment.getViolationtypeList).subscribe((result: any) => {
        if (result.status == 200) {
          localStorage.setItem("ViolationList", JSON.stringify(result.data))
        }
        else {
          this.sharedService.presentToast("حدث مشكلة ");
        }
      }),
        catchError(error => {
          this.sharedService.presentToast(error);
          return null;
        }
        )
    }
    else {
      fetch('/assets/RasedListViolationTypes.json')
        .then((response) => response.json())
        .then((data) => {
          localStorage.setItem("ViolationList", JSON.stringify(data))
        })
        .catch((error) => {
          console.error('Error loading JSON file:', error);
        });
    }

  }


  getViolationDetails(selectedTicket) {
    let showDetailsForm = {
      "ImportViolationDocument": {
        "BookNumber": selectedTicket?.BookNumber,
        "BookYear": selectedTicket?.BookYear
      },
      "ImportPublicOrganisation": {
        "Number": selectedTicket?.PublicOrganisationNumber
      },
      "ImportFixedPenaltyTicket": {
        "TicketNumber": selectedTicket?.TicketNumber,
        "BookYear": selectedTicket?.BookYear
      }
    }
    return this.getviolationApi(environment.violationDetails, showDetailsForm).pipe(
      switchMap((data: any) => {
        // Map details_result to selectedTicket.mappedDetails
        if (data?.ExportReturnMessage?.Code == 1) {
          selectedTicket.mappedDetails = {
            Status: data.ExportFixedPenaltyTicket?.Status,
            Type: data.ExportFixedPenaltyTicket?.Type,
            TicketNumber: data.ExportFixedPenaltyTicket?.TicketNumber + '-' + data.ExportViolationDocument?.BookNumber + '-' + data.ExportViolationDocument?.BookYear + '-' + data.ExportTicketPublicOrganisation?.Number,
            Year: data.ExportViolationDocument?.BookYear,
            BookNumber: data.ExportViolationDocument?.BookNumber,
            PublicOrg: data.ExportTicketPublicOrganisation,
            personDetails: data.ExportViolatorPermanentPerson,
            DateHappened: data.ExportFixedPenaltyTicket?.DateHappened,
            TimeHappened: data.ExportFixedPenaltyTicket?.TimeHappened,
            PlaceOfViolation: data.ExportFixedPenaltyTicket?.PlaceOfViolation,
            ExportFixedPenaltyTicketExtend: data.ExportFixedPenaltyTicketExtend,
            PlateNumber: data.ExportVehiclePlate?.PlateNumber,
            PlateCode: data.ExportVehiclePlate?.NewPlateCode,
            Speed: data.ExportFixedPenaltyTicket?.Speed,
            SpeedLimit: data.ExportFixedPenaltyTicket?.SpeedLimit,
            Model: data.ExportVehicleType?.Model,
            Make: data.ExportVehicleType?.Make,
            YearOfManufacture: data.ExportVehicleStaticInformation?.YearOfManufacture,
            MajorColor: data.ExportVehicleStaticInformation?.MajorColor,
            PlatePurposeTypeCode: data.ExportPlatePurposeType?.Code,
            PlatePurposeType: data.ExportPlatePurposeType?.Description,
            ViolationIssuer: data.ExportViolationIssuerMoiPerson,
            ViolationIssuerNationalNumber: data.ExportViolationIssuerPermanentPerson?.NationalNumber,
            ExportViolatorPublicOrganisation_violatorName: data?.ExportViolatorPublicOrganisation?.Name,
            ExportViolatorPublicOrganisation_violatorNumber: data?.ExportViolatorPublicOrganisation?.Number,
            ExportCommercialOrganisation_violatorName: data?.ExportCommercialOrganisation?.Name,
            ExportCommercialOrganisation_violatorNumber: data?.ExportCommercialOrganisation?.NationalNumber,
            ViolationsRow: data.ExportGroup?.row?.map((vres: any) => vres.ExportGrpViolationType.ArabicDescription),
            ViolaterName: data?.ExportViolatorPermanentPerson?.ArabicFirstName + ' ' +
              data?.ExportViolatorPermanentPerson?.ArabicSecondName + ' ' +
              data?.ExportViolatorPermanentPerson?.ArabicThirdName + ' ' +
              data?.ExportViolatorPermanentPerson?.ArabicFourthName + ' ' +
              data?.ExportViolatorPermanentPerson?.ArabicFamilyName,
            Image1: data?.ExportFixedPenaltyTicketExtend?.Image1,
            Image2: data?.ExportFixedPenaltyTicketExtend?.Image2,
            plateNumber: data?.ExportVehiclePlate?.NewPlateCode + " - " + data?.ExportVehiclePlate?.PlateNumber,
            ViolaterVehicel: data?.ExportVehicleType?.Make + " " + data?.ExportVehicleType?.Model + " " + data?.ExportVehicleStaticInformation?.MajorColor + " " + data?.ExportVehicleStaticInformation?.YearOfManufacture,
            totalAmount: data.ExportGroup.row.reduce((sum, item) => {
              const amount = parseFloat(item.ExportGrpViolationType.PenaltyAmount);
              return sum + amount;
            }, 0)
          };


          // Check condition for additional details
          if (data?.ExportViolationIssuerPermanentPerson?.NationalNumber != 0) {
            const detailsForm = {
              InputParameters: {
                CivilId: "",
                ResidentNatNumber: data?.ExportViolationIssuerPermanentPerson?.NationalNumber,
              },
            };

            // Fetch person details asynchronously
            return this.getviolationApi(environment.personDetailsDisplay, detailsForm).pipe(
              map((personResult: any) => {
                selectedTicket.mappedDetails.ViolationIssuerName =
                  personResult.Response?.ArabicFirstName + ' ' + personResult.Response?.ArabicSecondName + ' ' + personResult.Response?.ArabicThirdName + ' ' + personResult.Response?.ArabicFourthName + ' ' + personResult.Response?.ArabicFamilyName;
                return selectedTicket;
              })
            );
          }

          return of(selectedTicket);
        }
        else {
          this.sharedService.translate_ErrorMessage(data?.ExportReturnMessage?.Code, data?.ExportReturnMessage?.Message).subscribe(TranslateMsg => {
            this.sharedService.presentToast(TranslateMsg)
          })
          return of(null)
        }
      })
    );
  }


  goto_violationList(vlist: any[]) {
    this.loaderService.showCustomLoader(ListLoadingComponent); //added custom loader until it finish listViolationsSignal,added small timeout to render first the loader without glitch

    setTimeout(() => {
      const resultViolationList: ViolationsList_obj[] = vlist
        ?.filter(v => v?.ExportGrpKuwaitViolationDetails?.PublicOrgNumber !== 841)
        .map(violation => {
          const details = violation?.ExportGrpKuwaitViolationDetails;
          const v = new ViolationsList_obj();
          v.TicketNumber = details?.TicketNumber;
          v.BookNumber = details?.BookNumber;
          v.BookYear = details?.Year;
          v.PublicOrganisationNumber = details?.PublicOrgNumber;
          v.DateHappened = details?.DateHappened;
          v.TimeHappened = details?.TimeHappened;
          v.Type = details?.Type;
          return v;
        });

      if (resultViolationList.length > 0) {
        this.listViolationsSignal.set(resultViolationList);
        this.router.navigate(['/violations-list']);
      } else {
        this.sharedService.presentToast("لا توجد مخالفات");
      }

      this.loaderService.hideCustomLoader();
    }, 500);
  }
  //==========================================================

  ConfirmViolation(MoiPerson: any) {
    const violationDetails: ViolationsDisplay = this.ViolationformSignal();

    const violatorNumber = !isNaN(Number(violationDetails?.violatorPersonNumber))
      ? Number(violationDetails?.violatorPersonNumber)
      : '';

    const RasedCaptureViolationForm = {
      ImportViolationIssuerMoiPerson: { FileNumber: 0 },
      ImportViolationIssuerPermanentPerson: { NationalNumber: 0 },
      ImportTicketInvolvementSet: { ViolatorNumber: violatorNumber },
      ImportViolationDocument: { BookNumber: 0 },
      ImportFixedPenaltyTicket: {
        PlaceOfViolation: violationDetails?.Place || '',
        ViolatorSays: violationDetails?.violatorSays || '',
        TicketNumber: 0,
        Speed: Number(violationDetails?.VehicleSpeed) || 0,
        SpeedLimit: Number(violationDetails?.SpeedLimit) || 0,
        DateHappened: violationDetails?.DateHappened || '00010101',
        TimeHappened: violationDetails?.TimeHappened || '000000',
      },
      ImportViolationsWorkSet: {
        ReportAttachment: violationDetails?.ReportAttachment?.toString() || '',
        DriversLicenseAttachment: violationDetails?.DriversLicenseAttachment?.toString() || '',
        VehicleLicenseAttachment: violationDetails?.VehicleLicenseAttachment?.toString() || '',
        VehiclePlatesAttachment: violationDetails?.VehiclePlatesAttachment?.toString() || ''
      },
      ImportPlate: {
        Type: Number(violationDetails?.Vehicle?.VehicleInfo?.platePurposeType) || '',
        PlateNumber: Number(violationDetails?.Vehicle?.VehicleInfo?.plateNumber || violationDetails?.Vehicle?.VehicleInfo?.ForeignPlateNumber) || '',
        NumberCode: Number(violationDetails?.Vehicle?.VehicleInfo?.NumberCode) || '',
        PurposeCode: Number(violationDetails?.Vehicle?.VehicleInfo?.purposeCode) || '',
        NewPlateCode: Number(violationDetails?.Vehicle?.VehicleInfo?.plateChracter) || ''
      },
      ImportViolationDetails: {
        PlateCountryCode: violationDetails?.ForeignPlateCountryCode || '',
        ForeignPlateCategory: violationDetails?.ForeignPlateCategory || '',
        ForeignPlateCode: violationDetails?.ForeignPlateCode || '',
        ForeignPlateCharacters: violationDetails?.ForeignPlateCharacters || ''
      },
      ImportFixedPenaltyTicketExtend: {
        PlaceOfViolationFull: violationDetails?.PlaceOfViolationFull || ''
      },
      ImportGroupSelectedViolations: {
        row: (violationDetails?.ViolationsList || []).map(vio => ({
          ImportGrpSelectedViolationViolationType: {
            Code: vio?.ExportGrpViolationTypeViolationType?.Code
          }
        }))
      }
    };

    const ticketForm = {
      ImportViolationIssuerMoiPerson: { FileNumber: MoiPerson.FileNumber },
      ImportViolationIssuerPermanentPerson: { NationalNumber: MoiPerson.NationalNumber }
    };

    return this.getviolationApi(environment.patrolOfficer_tkt, ticketForm).pipe(
      exhaustMap((V3result: any) => {
        if (!V3result || V3result?.ExportWebServiceResponse?.ReturnCode !== 1) {
          throw new Error(V3result?.ExportWebServiceResponse?.ReturnMessage || 'حدث خطأ في الحصول على بيانات المخالفة');
        }

        const ViolationDocument = V3result;

        RasedCaptureViolationForm.ImportViolationIssuerMoiPerson.FileNumber = Number(MoiPerson.FileNumber);
        RasedCaptureViolationForm.ImportViolationIssuerPermanentPerson.NationalNumber = Number(MoiPerson.NationalNumber);
        RasedCaptureViolationForm.ImportViolationDocument.BookNumber = Number(ViolationDocument.ExportViolationDocument?.BookNumber) || 0;
        RasedCaptureViolationForm.ImportFixedPenaltyTicket.TicketNumber = Number(ViolationDocument.ExportFixedPenaltyTicket?.TicketNumber) || 0;

        return this.getviolationApi(environment.captureViolation, RasedCaptureViolationForm).pipe(
          map((result: any) => ({ result, ViolationDocument }))
        );
      }),
      switchMap((res: any) => {
        const { result, ViolationDocument } = res;
        if (!result || result?.ExportWebServiceResponse?.ReturnCode !== 1) {
          throw new Error(result?.ExportWebServiceResponse?.ReturnMessage || 'خطأ في رصد المخالفة');
        }

        const ticketDetail = result?.ExportWsFixedPenTkt?.TicketDetail || '';
        const dateHappened = result?.ExportWsFixedPenTkt?.DateHappened || '';
        const timeHappened = result?.ExportWsFixedPenTkt?.TimeHappened || '';

        this.set_VioationResult(timeHappened, dateHappened, ticketDetail, violationDetails);

        return this.handleLicenseSuspension(MoiPerson, violationDetails).pipe(
          switchMap(() => this.handleImageUpload(MoiPerson, ViolationDocument, ticketDetail))
        );
      })
    );
  }



  private handleLicenseSuspension(MoiPerson: any, violationDetails): Observable<any> {
    if (!violationDetails?.DriversLicenseAttachment) return of(null);

    const SuspendDrivingForm = {
      ImportUserMoiPerson: { FileNumber: MoiPerson.FileNumber },
      ImportUserPermanentPerson: { NationalNumber: MoiPerson.NationalNumber },
      ImportDriverPermanentPerson: {
        NationalNumber: Number.isNaN(Number(violationDetails?.violatorPersonNumber)) ? "" : Number(violationDetails?.violatorPersonNumber)
      },
      ImportLicenseType: { Code: violationDetails.SuspendLicense_type },
      ImportDrivingLicenseApplHistory: {
        Comments: violationDetails.SuspendLicense_Comments,
        StartDate: violationDetails?.DateHappened || format(new Date(), "yyyyMMdd"),
        EndDate: "29990101",
        AuthorisationPosition: MoiPerson?.position,
        AuthorisationPerson: MoiPerson?.userFullName
      }
    };

    return this.getviolationApi(environment.RasedSuspendDrivingLicense, SuspendDrivingForm).pipe(
      tap((SuspendResult: any) => {
        if (SuspendResult?.ExportReturnMessage?.ReturnCode == 1) {
          this.suspenedhasError(true);
        } else {
          this.suspenedhasError(true);
        }
      })
    );
  }
  private handleImageUpload(MoiPerson: any, ViolationDocument: any, TicketDetail: string): Observable<any> {
    if (!this.vioaltionImagesSignal() || this.vioaltionImagesSignal().length === 0) return of(null);

    const splitedTicketDetails = TicketDetail?.split('-');

    const captureImageForm = {
      ImportViolationIssuerMoiPerson: {
        FileNumber: Number(MoiPerson.FileNumber)
      },
      ImportViolationIssuerPermanentPerson: {
        NationalNumber: Number(MoiPerson.NationalNumber)
      },
      ImportFixedPenaltyTicket: {
        BookYear: Number(splitedTicketDetails[2]),
        TicketNumber: Number(ViolationDocument.ExportFixedPenaltyTicket.TicketNumber)
      },
      ImportViolationDocument: {
        BookNumber: Number(ViolationDocument.ExportViolationDocument.BookNumber)
      },
      ImportPublicOrganisation: {
        Number: Number(splitedTicketDetails[3])
      },
      ImportFixedPenaltyTicketExtend: {
        Image1: this.vioaltionImagesSignal()[0]?.replace("data:image/jpeg;base64,", '') || "",
        Image2: this.vioaltionImagesSignal()[1]?.replace("data:image/jpeg;base64,", '') || "",
      }
    };

    return this.getviolationApi(environment.captureViolationImage, captureImageForm).pipe(
      tap((imageResult: any) => {
        if (imageResult?.ExportWebServiceResponse?.ReturnCode == 1) {
          this.addImaghasError(false);
        } else {
          this.addImaghasError(true);
        }
      })
    );
  }
}