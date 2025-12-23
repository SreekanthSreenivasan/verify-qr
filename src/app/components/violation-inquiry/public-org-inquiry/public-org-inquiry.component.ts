import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { AlertController } from '@ionic/angular';
import { finalize } from 'rxjs/operators';
import { SharedService } from 'src/app/services/shared-service.service';
import { ViolationService } from 'src/app/services/violation.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-public-org-inquiry',
  templateUrl: './public-org-inquiry.component.html',
  styleUrls: ['./public-org-inquiry.component.scss'],
  standalone: false
})
export class PublicOrgInquiryComponent implements OnInit {
  Years = []
  Months = []
  constructor(
    public formBuilder: FormBuilder,
    public violationService: ViolationService,
    public sharedService: SharedService,
    private alertCtrl: AlertController
  ) {

  }
  resetForm() {
    this.publicOrg_Form.reset();
  }
  ngOnInit() {
    let currYear = new Date().getFullYear()
    for (var i = currYear; i >= currYear - 4; i--) {
      let year_ = {
        type: 'radio',
        label: i,
        value: i,
        checked: false,
        handler: data => {
          this.setYear(data?.value)
        }
      }
      this.Years.push(year_);
    }
    for (var month = 1; month <= 12; month++) {
      let _month = {
        type: 'radio',
        label: month,
        value: month,
        checked: false,
        handler: data => {
          this.setMonth(data?.value)
        }
      }
      this.Months.push(_month);

    }
  }

  prompt
  async OpenMonths() {
    this.prompt = this.alertCtrl.create({
      cssClass: 'month-alert',
      inputs: this.Months
    });
    (await this.prompt).present();
  }

  async OpenYears() {
    this.prompt = this.alertCtrl.create({
      cssClass: 'info-alert',
      inputs: this.Years
    });
    (await this.prompt).present();
  }

  async setYear(year: string) {
    this.selectedYear.setValue(year);
    await this.alertCtrl.dismiss()

  }

  async setMonth(month: string) {
    this.selectedMonth.setValue(month);
    await this.alertCtrl.dismiss()
  }

  publicOrg_Form = this.formBuilder.group({
    "InputCriteria": this.formBuilder.group({
      "PublicOrgNumber": ['', Validators.required],
      "Month": [''],
      "Year": ['']
    }, { validators: conditionalFieldsValidator('Month', 'Year') })
  })
  get selectedYear() {
    return this.publicOrg_Form.get("InputCriteria").get('Year')
  }
  get selectedMonth() {
    return this.publicOrg_Form.get("InputCriteria").get('Month')
  }
  get PublicOrgNumber() {
    return this.publicOrg_Form.get("InputCriteria").get('PublicOrgNumber')
  }
  isSubmited = false
  get_Governmental_violations() {
    if (this.publicOrg_Form.valid) {
      this.isSubmited = true

      this.violationService.getviolationApi(environment.listViolationsForPublicOrg, this.publicOrg_Form.value).pipe(
        finalize(() => {
          this.isSubmited = false;
        })
      ).subscribe(publicResultList => {
        if (publicResultList?.ResponseReturnMessage?.Code == 1 || publicResultList?.ResponseReturnMessage?.Code == 2) {
          this.violationService.goto_violationList(publicResultList?.ExportGroupViolationsList?.row)
        }
        else {
          this.sharedService.translate_ErrorMessage(publicResultList?.ResponseReturnMessage?.Code, publicResultList?.ResponseReturnMessage?.Message).subscribe(TranslateMsg => {
            this.sharedService.presentToast(TranslateMsg)
          })
        }

      })
    }
  }
}
export function conditionalFieldsValidator(
  field1: string,
  field2: string
): ValidatorFn {
  return (formGroup: AbstractControl): ValidationErrors | null => {
    const value1 = formGroup.get(field1)?.value;
    const value2 = formGroup.get(field2)?.value;

    if ((value1 && !value2) || (!value1 && value2)) {
      return { conditionalFieldsError: true };
    }
    return null; // Valid if both are empty or both have values
  };
}