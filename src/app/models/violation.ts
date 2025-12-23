import { Person } from "./person";
import { RSAH_row, Vehicle } from "./vehicle";

export class ViolationResult {
   ViolationTime: string;
   ViolationDate: string;
   ViolationTicketNumber: string;
   suspendedhasError = false
   addImageshasError = false
   violaterName: string
   violaterNumber: string
}


export class ViolationsDisplay {
   ViolatorArabicFullName: string;
   ViolatorCivilID: string;
   violatorPersonNumber: string;
   violatorImg: string

   ViolatedVehiclePlateNumber: string;
   ViolatedVehicleplateChracter: string;
   ViolatedVehiclePlatePurposeType: string
   ViolatedVehiclePlatePurposeDescription: string //نوع الترخيص
   ViolatedVehicleModel: String // النوع
   ViolatedVehicleMake: String // النوع
   ViolatedVehicleColor: String // اللون
   ViolatedVehicleYearOfManufacture: string
   ViolatedVehicleIndicatorList: RSAH_row[];
   NumberCode: string// رقم خاص بالهيئة الدبلوماسية CD Code
   Place: string // مكان المخالفة
   VehicleSpeed: string
   SpeedLimit: string
   DateHappened: string
   TimeHappened: string

   ViolationsList: [{
      ExportGrpViolationTypeViolationType: {
         Code: string
         Type: string
         Description: string
         PenaltyAmount: string
         ApplicablePeriod: string
         SeverityStatus: string
         ArabicDescription: string
         Points: string
         PunishmentAmount: string
         OverSpeed: string
         AutoPayableFlag: string
      }
   }]
   ReportAttachment: string;
   DriversLicenseAttachment: string;
   VehicleLicenseAttachment: string;
   VehiclePlatesAttachment: string;
   violatorSays: string;
   personNumber: string;
   violatorFullArabicName: string;
   violatorCivilId: string;
   Vehicle: Vehicle
   //=========new - RasedSuspendDrivingLicense ===================
   SuspendLicense_type: ""
   SuspendLicense_Comments: ""
   //============new===========================
   MoiIdentifier: string = ''
   DataVersion: string = ''
   ForeignPlateNumber: string = ''
   ForeignPlateCountryCode: string = ''
   ForeignPlateCategory: string = ''
   ForeignPlateCode: string = ''
   ForeignPlateCharacters: string = ''
   PlaceOfViolationFull: string = ''

}




export class RASED_LIST_VIOLATION_TYPES {
   ExportWebServiceResponse: {
      ReturnCode: string
      ReturnMessage: string
   }
   ExportNextViolationType: {
      Code: string
   }
   ExportGroupViolationTypes: {
      row: [{
         ExportGrpViolationTypeViolationType: {
            Code: string
            Type: string
            Description: string
            PenaltyAmount: string
            ApplicablePeriod: string
            SeverityStatus: string
            ArabicDescription: string
            Points: string
            PunishmentAmount: string
            OverSpeed: string
            AutoPayableFlag: string
         }
      }]
   }
}

export class RasedLocation {
   lat: number
   long: number
   coordinates: string
   arabicAddress: string
   administrativeArea: string
}


export class violations_statistics {
   vilationStatus: string
   violationDate: string
   violationTime: string
   ticketNumber: string
   vehicle: string
   violatorName: string
   violatorCivilID: string
   violationList: []
   capturedBy_ID: string
   capturedBy_Name: string
   violationLocation: string
   placeOfViolation: string
}

export class ViolationsList_obj {
   TicketNumber: string
   BookNumber: string
   BookYear: string
   PublicOrganisationNumber: string
   DateHappened: string
   TimeHappened: string
   Type: string


}
