export class GCCCountry {

    // id!: number; 
    // ar!: string; 
    // en!: string;

    PlateCountryCode!: number;
    PlateCountryName!: string;
    PlateCountryNameAr!: string;
    ForeignPlateCategory!: ForeignPlateCategory[];

}

export class ForeignPlateCategory {
    Code!: number;
    Type!: string;
    color!: string;
    Details!: any[]
}
