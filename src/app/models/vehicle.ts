import { Person } from "./person"

export class VehicleDetails {
    VehicleType: string // Kuwaiti or non-Kuwaiti
    plateChracter: string = ''
    plateNumber: string = ''
    purposeCode: string = ''
    platePurposeType: string = ''
    platePurposeDescription: string = ''//نوع الترخيص
    vehicleModel: String = '' // النوع
    vehicleMake: String = '' // النوع
    Color: String = '' // اللون
    MinorColor: String = ''
    ThirdColor: String = ''
    yearOfManufacture: string = '' //سنة الصنع
    fullArabicName: string = '' //اسم المالك
    personNumber: string = ''//المالك
    owner: Person
    country: string//الدولة
    NumberCode: string // رقم خاص بالهيئة الدبلوماسية 
    VehicleIdNumber: string //رقم القاعدة
    TowingIndicator: string//سمح بالجر
    LastEntryTime: string
    LastEntryDate: string
    LastEntryPort: string//اخر دخول
    LastExitTime: string
    LastExitDate: string
    LastExitPort: string//اخر خروج
    DriverIdNumber: string
    DriverIdType: string
    bg_color: string
    vehicleStatus: string
    //==============================================
    GovernorateCode: string
    //foreign vehicles
    MoiIdentifier: string = ''
    DataVersion: string = ''
    ForeignPlateNumber: string = ''
    ForeignPlateCountryCode: string = ''
    ForeignPlateCategory: string = ''
    ForeignPlateCode: string = ''
    ForeignPlateCharacters: string = ''
    //=====================================
    violatedVehicle: boolean;
    Disabled_parking_permit: boolean;
    //=====================================
    MovementType: string
    MovementDate: string
    MovementTime: string
    MovementBorder: string

}

export class Vehicle {
    VehicleInfo: VehicleDetails = new VehicleDetails()
    VehicleIndicatorList: RSAH_row[]

}

export class vechicles_List {
    VehicleType: string // K || F
    Vehicles_List: [] // if Kuwaiti -> RSAE   else -> RSAF List 
    ForeignPlateCategory
    ForeignPlateCode
}


//LIST_KUWAITI_VEHICLES
export class RSAE {
    ExportWebServiceResponse: {
        ReturnCode: string
        ReturnMessage: string
    }
    ExportVehiclePlate: {
        PlateNumber: string
    }
    ExportIndicatorMainWorkSet: {
        VehType: string
    }
    ExportGroup: {
        row: RSAE_Row[]

    }
}

export class RSAE_Row {
    ExportGrpMainWorkSet: {
        Vehicle: string
    }
    ExportGrpVehiclePlate: {
        NewPlateCode: string
        Type: string
    }
    ExportGrpVehicleType: {
        Model: string
        Make: string
    }
    ExportGrpVehicleStaticInformation: {
        YearOfManufacture: string
        MajorColor: string
        VehicleIdentificationNumber: string
        MinorColor: string
        ThirdColor: string
    }
    ExportGrpVehicleOwnerRegistration: {
        Identifier: string
        Status: string
    }
    ExportGrpPlatePurposeType: {
        Description: string
        Code: string
    }
}

//RSAF_LIST_FOREIGN_VEHICLES
export class RSAF {
    attributes: {
        command: string,
        exitState: string,
        exitStateType: string,
        exitStateMsg: string
    }
    ExportWebServiceResponse: {
        ReturnCode: string
        ReturnMessage: string
    }
    ExportGdc2moiMovementInformation: {
        PlateNumber: string
    }
    ExportViolationDetails: {
        PlateCountryCode: string,
        ForeignPlateCategory: string,
        ForeignPlateSource: string,
        ForeignPlateCode: string,
        ForeignPlateCharacters: string
    }
    ExportMainWorkSet: {
        VehType: string
    }
    ExportGroup: {
        row: RSAF_row[]
    }
}

export class RSAF_ExportViolationDetails {
    PlateCountryCode: string
    ForeignPlateCategory: string
    ForeignPlateSource: string
    ForeignPlateCode: string
    ForeignPlateCharacters: string
}
export class RSAF_row {
    ExportGrpIefSupplied: {
        Select: string
    }
    ExportGrpGdc2moiMovementInformation: {
        PlateCharacters: string
        Model: string
        VehicleIdNumber: string
        YearOfManufacture: string
        MovementDate: string
        MovementType: string
        MovementTime: string
        DriverIdNumber: string
        DriverIdType: string
        PlateNumber: string
        MoiIdentifier: string
        DataVersion: string
    }
    ExportGrpGdc2moiCountry: {
        MoiIdentifier: string
        CustomsText: string
    }
    ExportGrpGdc2moiCity: {
        CustomsText: string
    }
    ExportGrpGdc2moiBorder: {
        CustomsText: string
    }
    ExportGrpGdc2moiColor: {
        CustomsText: string
    }
    ExportGrpGdc2moiMake: {
        CustomsText: string
    }
    ExportGrpMainWorkSet: {
        Vehicle: string
        Country: string
    }
    ExportGrpPlateGdc2moiColor: {
        CustomsText: string
    }
    ExportGrpEnglishViolationDetails: {
        ForeignPlateCharacters: string
    }
}


//GET_KUWAIT_VEHICLE_DETAILS
export class RSAJ {

    attributes: {
        exitStateMsg: string
        exitStateType: string
        exitState: string
        command: string
    }
    ExportWebServiceResponse: {
        ReturnCode: string
        ReturnMessage: string
    }
    ExportVehiclePlate: {
        Identifier: string
        PlateNumber: string
        GovernorateCode: string
        NewPlateCode: string,
        Type: string
    }
    ExportPlatePurposeType: {
        Code: string,
        Description: string
    }
    ExportVehicleType: {
        Make: string,
        Model: string
    }
    ExportIndicatorMainWorkSet: {
        VehType: string
    }
    ExportVehicleOwnerRegistration: {
        Identifier: string,
        Status: string
    }
    ExportVehicleStaticInformation: {
        YearOfManufacture: string,
        MajorColor: string,
        MinorColor: string
        ThirdColor: string
        VehicleIdentificationNumber: string
    }
}

//LIST_VEHICLE_INDICATORS
export class RSAH {
    ExportWebServiceResponse: {
        ReturnCode: string
        ReturnMessage: string
    }
    ExportVehicleTypeIefSupplied: {
        Select: string
    }
    ExportGdc2moiMovementInformation: {
        VehicleIdNumber: string
        DriverIdNumber: string
    }
    ExportPersonEntry: {
        ArabicFullName: string
        PersonType: string
        PersonNumber: string
        Nationlity: string
        BirthDate: string
        Sex: string
    }
    ExportMainWorkSet: {
        LastExitTime: string
        LastExitDate: string
        LastEntryTime: string
        LastEntryDate: string
        ExitPort: string
        EntryPort: string
        Vehicle: string
        Country: string
        VehicleNo: string
        TowingIndicator: string
    }
    ExportGroup: {
        row: RSAH_row[]
    }
}

export class RSAH_row {
    ExportGrpMainWorkSet: {
        SecurityStatus: string
        CategoryName: string
    }
}

//LIST_VEHICLE_IND_DETAILS
export class RSAI {
    ExportWebServiceResponse: {
        ReturnCode: string
        ReturnMessage: string
    }
    ExportVehicleTypeIefSupplied: {
        Select: string
    }
    ExportGdc2moiMovementInformation: {
        VehicleIdNumber: string
    }
    ExportMainWorkSet: {
        CategoryName: string
    }
    ExportGroup: {
        row: [{
            ExportGrpMainWorkSet: {
                Note: string
                CrimeType: string
                OrganizationName: string
                Date: string
                Status: string
            }
        }]
    }
}

//GET_VEHICLE_DETAILS_BY_VIN
export class RSAG {
    ExportWebServiceResponse: {
        ReturnCode: string
        ReturnMessage: string
    }
    ExportVehicleStaticInformation: {
        VehicleIdentificationNumber: string
        YearOfManufacture: string
        MajorColor: string
        MinorColor: string
        ThirdColor: string
    }
    ExportIndicatorMainWorkSet: {
        VehType: string
    }
    ExportVehicleOwnerRegistration: {
        Identifier: string
        Status: string

    }
    ExportPlatePurposeType: {
        Code: string
        Description: string
    }
    ExportVehiclePlate: {
        Identifier: string
        PlateNumber: string
        GovernorateCode: string
        NewPlateCode: string
        Type: string
    }
    ExportVehicleType: {
        Make: string
        Model: string
    }
    ExportGdc2moiMovementInformation: {
        MoiIdentifier: string
        PlateNumber: string
        VehicleIdNumber: string
        Model: string
        YearOfManufacture: string
        OwnerNumber: string
        DriverIdNumber: string
        PlateCharacters: string
        DriverIdType: string
    }
    ExportGdc2moiCity: {
        CustomsText: string
    }
    ExportGdc2moiCountry: {
        CustomsText: string
        MoiIdentifier: string
    }
    ExportGdc2moiColor: {
        MoiIdentifier: string
        CustomsText: string
    }
    ExportGdc2moiMake: {
        MoiIdentifier: string
        CustomsText: string
    }
    ExportGdc2moiBorder: {
        MoiIdentifier: string
        CustomsText: string
    }
    ExportInterpolVehicle: {
        VinNo: string
        YearOfManifacture: string
        MajorColor: string
        Make: string
        Model: string
        PlateNo: string
    }
}
//==============================================================================
