import { Component, ViewChild, ElementRef, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import jsQR from 'jsqr';
import { Platform } from '@ionic/angular';
import { JwtService } from 'src/app/services/jwt.service';
import { SharedService } from 'src/app/services/shared-service.service';
import { BarCodeService } from 'src/app/services/bar-code.service';
@Component({
    selector: 'app-qr-code',
    templateUrl: './qr-code.page.html',
    styleUrls: ['./qr-code.page.scss'],
    standalone: false
})
export class QrCodePage implements OnInit {
  scanResult: any = null;
  scannedArrayData: any = null
  returnCode: any = 1;
  returnMsg = '';
  detailsAr: any = null
  documentDetails: any = null
  isDark = false;
  showLoader: boolean = false;
  constructor(
    public location: Location,
    private plt: Platform,
    private jwtService: JwtService,
    public _sharedService: SharedService,
    public barCodeService: BarCodeService
  ) {

    const isInStandaloneMode = () =>
      'standalone' in window.navigator && window.navigator['standalone'];
    if (this.plt.is('ios') && isInStandaloneMode()) {
      console.log('I am a an iOS PWA!');
    }
  }

  ngOnInit() {
    this.startScan()
    this.isDark = this._sharedService.isAppInDarkMode()
    console.log(this.isDark, 'darkmode');

  }

  async startScan() {
    try {
      const scannedBarcodes = await this.barCodeService.scanBarcode();
      this.scanResult = await scannedBarcodes.displayValue;
      console.log(this.scanResult);

      if (this.scanResult) {
        this.verifyApi()
      }
    } catch (error) {
      console.log(error);
      // Handle the error here
    }
  }
  personalImage = ''
  personName = ''
  verifyApi() {
    this.showLoader = true;
    this.jwtService.callverifiyDocument(this.scanResult).subscribe(async result => {
      if (result && result?.data) {
        if (result?.status == 200) {
          this.scannedArrayData = result?.data;
          if (this.scannedArrayData?.returnCode == '1') {
            this.returnCode = await this.scannedArrayData?.returnCode;
            this.documentDetails = await this.getData('resultAr');
            this.returnMsg = this.scannedArrayData?.resultAr['الحالة'];
            this.detailsAr = await this.getData('dataAr');
            if (this.scannedArrayData?.resultEn['Document type'] === 'eVISA') {
              console.log("here")
              let photoDetails = this.detailsAr.find(x => x.includes('الصورة الشخصية'))
              if (photoDetails) { this.personalImage = this.getImageData(photoDetails[1]) }
              this.personName = this.detailsAr.find(x => x.includes("الإسم"))[1]
            }
            this.showLoader = false;

          }
          else if (this.scannedArrayData?.result?.ReturnCode != '1') {
            this.returnCode = await this.scannedArrayData?.result?.ReturnCode;
            this.returnMsg = await this.scannedArrayData?.result?.ReturnMessage
            this.showLoader = false;
          }
          else {
            console.log("error 2");
            this.showLoader = false;
            this._sharedService.presentToast("حدث خطأ في قراءة البيانات")
            this.location.back()
          }
        }
        else {
          this.showLoader = false;
          this._sharedService.presentToast("حدث خطأ في مسح رمز الاستجابة السريع")
          this.location.back()
        }
      }


    }, (e) => {
      console.log("error", e);
      this.showLoader = false;
      this._sharedService.presentToast("حدث خطأ في مسح رمز الاستجابة السريع")
      this.location.back()
    })
  }

  async getData(type: any) {
    return Object.entries(this.scannedArrayData[type]);
  }

  getValueOfArray(type: any) {
    return Object.entries(type);
  }
  getClass(returncode: any) {
    if (returncode == "1") {
      return 'success'
    }
    else if (returncode == "2") {
      return 'danger'
    }
    else if (returncode == "3") {
      return 'warning'
    }
  }

  checkvalue(dataAr) {
    return typeof (dataAr) == 'object'
  }
  getImageData(Imgdata) {
    const uint8Array = new Uint8Array(Imgdata?.data);
    const blob = new Blob([uint8Array], { type: 'image/png' }); // Change type to your image MIME type

    // Create a URL for the Blob
    return URL.createObjectURL(blob);
  }
  showImage() {
    this._sharedService.showImage(this.personalImage)
  }
}
