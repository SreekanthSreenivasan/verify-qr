import { Injectable } from '@angular/core';
import { SharedService } from './shared-service.service';
import { BarcodeFormat, BarcodeScanner } from '@capacitor-mlkit/barcode-scanning';
import { Router } from '@angular/router';
import { VehicleService } from './vehicle.service';
import { LoaderService } from './loader.service';
import { VehicleProfileLoadingComponent } from '../components/loading/vehicle-profile-loading/vehicle-profile-loading.component';
@Injectable({
  providedIn: 'root'
})
export class BarCodeService {
  constructor(
    private sharedService: SharedService, private router: Router, private _vehicleService: VehicleService,private loaderService : LoaderService
  ) { }

  async scanBarcode(): Promise<any> {
    const formats: BarcodeFormat[] = [
      BarcodeFormat.QrCode,
      BarcodeFormat.Code128,
      BarcodeFormat.Codabar,
      BarcodeFormat.Ean13,
      BarcodeFormat.DataMatrix,
    ];

    try {
      const result = await BarcodeScanner.scan({ formats });
      return result.barcodes[0];
    } catch (error) {
      console.error('Error scanning BAR code:', error);
      this.router.navigate(['/home'])
      throw error;
    }
  }


  async scan_VinNumberCode() {
    try {
      const scannedBarcodes = await this.scanBarcode();

      if (scannedBarcodes.displayValue && scannedBarcodes.displayValue != '') {
        let scannedValue = scannedBarcodes.displayValue
        if (scannedBarcodes.format != BarcodeFormat.DataMatrix) {
          scannedValue = scannedBarcodes.displayValue.toString().substring(0, 17)
        }
        this.onVinSubmit(scannedValue)
      }
      // Handle the scanned barcodes here
    } catch (error) {
      // Handle the error here
      console.log("error in scanner", error);
      this.router.navigate(['/home'])
    }
  }

  async onVinSubmit(vinNumber) {
    this.loaderService.showCustomLoader(VehicleProfileLoadingComponent)
    let vinNoForm = {
      ImportVehicleStaticInformation: {
        VehicleIdentificationNumber: vinNumber
      }
    };
    this._vehicleService.searchByVinNumber(vinNoForm, '/vehicle-profile', true).subscribe(result => {
      if (!result) {
        this.loaderService.hideCustomLoader()
        this.router.navigate(['/home'])
      }
    }, error => {
      this.loaderService.hideCustomLoader()
      this.sharedService.presentToast(error)
    }, () => {
      this.loaderService.hideCustomLoader()
    });

  }
}
