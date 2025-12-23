import { AfterViewInit, Component, EventEmitter, Input, Output, Renderer2, ViewChild } from '@angular/core';
import { PopoverController } from '@ionic/angular';
import { StorageService } from 'src/app/services/storage/storage.service';
import { SharedService } from '../../services/shared-service.service';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { NgOtpInputComponent, NgOtpInputConfig } from 'ng-otp-input';
import { Location } from "@angular/common"
import { Router } from '@angular/router';

@Component({
    selector: 'app-pin-creation-modal',
    templateUrl: './pin-creation-modal.component.html',
    styleUrls: ['./pin-creation-modal.component.scss'],
    standalone: false
})
export class PinCreationModalComponent implements AfterViewInit {
  pin: string = "";
  resettingPassword: boolean = false
  @ViewChild(NgOtpInputComponent, { static: false }) ngOtpInput: NgOtpInputComponent;
  firstPinEntry: string | null = null;
  @Input() selectedService // it will have value 'changePin' when coming from menu pin change 
  @Output() pinResult = new EventEmitter<any>();
  showSuccessAnimation = false;
  title: any = 'أدخل الرمز الشخصي'
  otpOptions: NgOtpInputConfig = {
    allowNumbersOnly: true,
    length: 6,
    isPasswordInput: true,
  };
  constructor(private renderer: Renderer2, private _sharedService: SharedService, private storage: StorageService, private popoverCtrl: PopoverController, private router: Router) {
    this._sharedService.dismissLoading()
  }

  ngOnChanges(): void {
    this.title = this.selectedService === 'changePin' ? 'أدخل الرمز الشخصي الحالي' : 'أدخل الرمز الشخصي';
  }

  ngAfterViewInit() {
    const inputs = document.querySelectorAll('.otp-input');
    inputs.forEach((input: HTMLInputElement) => {
      this.renderer.setAttribute(input, 'inputmode', 'numeric');
    });
    setTimeout(() => {
      let eleId = this.ngOtpInput.getBoxId(0);
      this.ngOtpInput.focusTo(eleId);
    }, 500)
  }


  checkPin(event: any) {
    if (event?.length === 6) {
      this.pin = event;
      this.resettingPassword ? this.resetPin() :
        (this.selectedService === 'changePin' ? this.changePin() : this.submitPin());
    }
  }

  async triggerErrorFeedback() {
    await Haptics.impact({ style: ImpactStyle.Heavy });
  }

  async submitPin() {
    if (!this.firstPinEntry) {
      this.firstPinEntry = this.pin;
      this.pin = "";
      this.ngOtpInput.setValue('');
      let eleId = this.ngOtpInput.getBoxId(0);
      this.ngOtpInput.focusTo(eleId);
      this.title = 'تأكيد الرمز الشخصي'
    } else if (this.pin == this.firstPinEntry) {
      this.storage.setStorageEncrypted('appPin', this.pin);
      this.showSuccessAnimation = true;
      setTimeout(() => {
        this.pinResult.emit({ confirmed: true });
      }, 2500);
    } else {
      this.reset();
      this.triggerErrorFeedback();
      this._sharedService.presentToast("الرمز الشخصي غير متطابق");
    }
  }

  reset() {
    this.pin = "";
    this.firstPinEntry = null;
    this.title = this.selectedService === 'changePin' ? 'أدخل الحالي الرمز الشخصي' : 'أدخل الرمز الشخصي';
    this.ngOtpInput.setValue('');
    let eleId = this.ngOtpInput.getBoxId(0);
    this.ngOtpInput.focusTo(eleId);
  }


  async changePin() {
    const currentPin = await this.storage.getStorageEncrypted('appPin')
    const enteredPin = this.pin

    if (currentPin === enteredPin) {
      this.resettingPassword = true
      this.pin = "";
      this.ngOtpInput.setValue('');
      let eleId = this.ngOtpInput.getBoxId(0);
      this.ngOtpInput.focusTo(eleId);
      this.title = "أدخل الرمز الشخصي"
    } else {
      this.reset();
      this.triggerErrorFeedback();
      this._sharedService.presentToast("الرمز الشخصي غير متطابق");
    }
  }

  resetPin() {
    const resetInput = () => {
      this.pin = '';
      this.ngOtpInput.setValue('');
      this.ngOtpInput.focusTo(this.ngOtpInput.getBoxId(0));
    };
    if (!this.firstPinEntry) {
      this.firstPinEntry = this.pin;
      this.title = 'تأكيد الرمز الشخصي';
      resetInput();
    } else if (this.pin === this.firstPinEntry) {
      this.storage.setStorageEncrypted('appPin', this.pin);
      this.showSuccessAnimation = true;
      setTimeout(() => {
        this.showSuccessAnimation = false;
        this.router.navigate(['/home']);
      }, 2500);
    } else {
      resetInput();
      this.title = "أدخل الرمز الشخصي"
      this.firstPinEntry = null;
      this._sharedService.presentToast("الرمز الشخصي غير متطابق");
      this.triggerErrorFeedback();
    }
  }



}