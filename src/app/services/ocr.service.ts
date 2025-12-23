import { Injectable } from '@angular/core';
import { ActionSheetController } from '@ionic/angular';
import { Ocr, TextDetections } from '@capacitor-community/image-to-text';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { CameraSource, Camera, CameraDirection, CameraResultType } from '@capacitor/camera';
import { SharedService } from './shared-service.service';
import { PersonService } from './person.service';


@Injectable({
  providedIn: 'root'
})
export class OcrService {
  imgSrc: SafeUrl | undefined;
  text: string = '';
  ocrText: string = '';
  ocr_direction: string = '';
  path: any = '';
  private civilId: any;
  private civilID_Regex = /^[1-3][0-9][0-9]((0[13578]|[1][02])(0[1-9]|[12][0-9]|3[01])|(0[469]|(11))(0[1-9]|[12][0-9]|30)|(02)(0[1-9]|1[0-9]|2[0-8]))[0-9]{5}$|(^[1-3](04|08|[2468][048]|[13579][26])|(300))(0229)[0-9]{5}$/
  constructor(private location: Location, private sharedService: SharedService, private actionSheetController: ActionSheetController, private router: Router, private sanitizer: DomSanitizer, private _personService: PersonService) { }

  async takePic(data,goToURL) {
    this.ocr_direction = goToURL
    this.ocrText = '';
    try {
      // Show action sheet for camera or gallery selection
      const actionSheet = await this.actionSheetController.create({
        mode: 'ios',
        buttons: [
          {
            text: 'التقط صورة',
            icon: 'camera',
            handler: () => {
              this.captureImage(CameraSource.Camera, data);
            }
          },
          {
            text: 'اختار صورة',
            icon: 'images',
            handler: () => {
              this.captureImage(CameraSource.Photos, data);
            }
          },
          {
            text: 'تراجع',
            role: 'cancel',
            icon: 'close',
            handler: () => {
              // this.router.navigate(['/home']);
            }
          }
        ]
      });
      await actionSheet.present();

    } catch (err) {
      this.sharedService.presentToast("حدث خطأ في التقاط الصوره")
      console.log("Error:", err);
      // this.router.navigate(['/home']);
    }
  }


  async captureImage(source: CameraSource, action: any) {
    try {
      const photo = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        direction: CameraDirection.Rear,
        resultType: CameraResultType.Uri,
        source // Use the source from either Camera or Gallery

      });

      const imageUrl = photo.webPath;

      if (!imageUrl) return;

      this.imgSrc = this.sanitizer.bypassSecurityTrustUrl(imageUrl);
      this.path = photo.path;
      console.log('path', this.path);
      if (action == 'numberPlate') {
        await this.recognizeText(this.path);
      }
      else {
        await this.civilIdCheck(this.path);
      }

    } catch (err) {
      //this.sharedService.presentToast("Error in capturing image");
      console.log("Error:", err);
      // this.router.navigate(['/home']);
    }
  }

  async recognizeText(imageUrl: string): Promise<{ fiveDigitnumber: any }> {
    try {
      const ocrResult = await this.processImage(imageUrl);
      const { fiveDigitnumber } = ocrResult;
      this.ocrText = fiveDigitnumber;
      if (this.ocrText != null) {
        this.router.navigate(['/automated-scanner']);
      }
      else {
        this.sharedService.presentToast("حدث خطأ في معالجة الصوره");
        // this.router.navigate(['/home']);
      }
    } catch (error) {
      // this.presentErrorToast('Error during OCR.');
      return { fiveDigitnumber: '' };
    } 

  }


  async processImage(filename: string): Promise<{ fiveDigitnumber: any }> {
    try {
      const data: TextDetections = await Ocr.detectText({ filename });
      const detectedText = data.textDetections.map((detection: any) => detection.text).join('\n');
      const numbers = detectedText.match(/\d+/g)?.join(' ') || '';
      localStorage.setItem('ocrNumber', numbers);
      const regex = /\b\d{4,5}\b/g;
      const regex2 = /\b\d{2}\b/g;
      const regex1 = /\b\d{1}\b/g;
      let five = numbers.match(regex)
      let two = numbers.match(regex2)
      if (two == null) {
        two = numbers.match(regex1)
      }
      const fiveDigitnumber = two != null ? two + '-' + five : five;
      // const text = detectedText.replace(/\d+/g, '').trim();
      this.sharedService.dismissLoading()
      return { fiveDigitnumber };
    } catch (error) {
      this.sharedService.presentToast("حدث خطأ في معالجة الصوره")
      console.error('Error during image processing:', error);
      this.sharedService.dismissLoading()
      return { fiveDigitnumber: '' };
    }

  }

  async civilIdCheck(filename: any) {
    const data: TextDetections = await Ocr.detectText({ filename });
    if (data.textDetections.length > 0) {
      for (let detection of data.textDetections) {
        const detectedText = detection.text;
        const match = detectedText.match(/\b\d{12}\b/);
        if (match) {
          this.civilId = match[0]
          this.civilID_OCR();
          return;
        }
        else {
          // Check for the MRZ format
          const trimmedText = detectedText.replace(/\s+/g, ''); // Remove spaces
          if (trimmedText.length >= 27) { // Ensure there are enough characters
            const remaining = trimmedText.slice(15);
            const remainingMatch = remaining.match(/\b\d{12}\b/);
            if (remainingMatch) {
              this.civilId = remainingMatch[0]
              this.civilID_OCR()
              return;
            }
          }
        }
      }
      if (!this.civilId) {
        this.sharedService.presentToast("لم يتم العثور على الرقم المدني")
      }
    }
    else {
      this.sharedService.presentToast("حدث خطأ في التقاط الصوره")
    }
  }

  async civilID_OCR() {
    if (this.civilID_Regex.test(this.civilId)) {
      let personRasedForm = {
        "ImportPermanentPerson": {
          "NationalNumber": "",
          "CivilIdNumber": this.civilId
        },
        "ImportIdNumber": { "Number": "" },
        "ImportRequestForSearch": { "GccCountryCode": "" },
        "ImportAlienPassport": {
          "PassportNo": ""
        },
      }
      await this._personService.getPersonDetails(personRasedForm);
    }
    else {
      this.sharedService.presentToast("حدث خطأ في التقاط الصوره")
    }
  }
}
