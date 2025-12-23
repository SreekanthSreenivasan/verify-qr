import { Component, OnInit } from '@angular/core';
import { FormBuilder, MaxLengthValidator, Validators } from '@angular/forms';
import { finalize } from 'rxjs/operators';
import { SharedService } from 'src/app/services/shared-service.service';
import { ViolationService } from 'src/app/services/violation.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-individual-inquiry',
  templateUrl: './individual-inquiry.component.html',
  styleUrls: ['./individual-inquiry.component.scss'],
  standalone: false
})
export class IndividualInquiryComponent implements OnInit {

  constructor(public formBuilder: FormBuilder,
    public violationService: ViolationService,
    public sharedService: SharedService) { }

  ngOnInit() { }
  individualForm = this.formBuilder.group({
    "InputCriteria": this.formBuilder.group(
      { "CivilId": ['', Validators.required] })
  })
  get NationalNumber() {
    return this.individualForm.get("InputCriteria").get('CivilId')
  }
  isSubmited = false
  resultViolationList = []
  get_individual_violations() {
    this.isSubmited = true

    this.violationService.getviolationApi(environment.listViolationforIndividual, this.individualForm.value).pipe(
      finalize(() => {
        this.isSubmited = false;
      })
    ).subscribe(publicResultList => {
      this.resultViolationList = []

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
  resetForm() {
    this.individualForm.reset();
  }
}
