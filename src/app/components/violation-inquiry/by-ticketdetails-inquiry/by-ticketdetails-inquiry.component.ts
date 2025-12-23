import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { SharedService } from 'src/app/services/shared-service.service';
import { ViolationService } from 'src/app/services/violation.service';

@Component({
  selector: 'app-by-ticketdetails-inquiry',
  templateUrl: './by-ticketdetails-inquiry.component.html',
  styleUrls: ['./by-ticketdetails-inquiry.component.scss'],
  standalone: false
})
export class ByTicketdetailsInquiryComponent implements OnInit {
  Years = []
  Months = []
  constructor(
    public formBuilder: FormBuilder,
    public violationService: ViolationService,
    public sharedService: SharedService,
    public router: Router,
    private alertCtrl: AlertController
  ) {

  }
  resetForm() {
    this.selectedTicket_form.reset();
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
  }

  prompt


  async OpenYears() {
    this.prompt = this.alertCtrl.create({
      cssClass: 'info-alert',
      inputs: this.Years
    });
    (await this.prompt).present();
  }

  async setYear(year: string) {
    this.BookYear.setValue(year);
    await this.alertCtrl.dismiss()

  }



  selectedTicket_form = this.formBuilder.group({
    BookNumber: ['', Validators.required],
    BookYear: ['', Validators.required],
    PublicOrganisationNumber: ['', Validators.required],
    TicketNumber: ['', Validators.required],
  })
  get PublicOrganisationNumber() {
    return this.selectedTicket_form.get('PublicOrganisationNumber')
  }
  get BookYear() {
    return this.selectedTicket_form.get('BookYear')
  }

  get BookNumber() {
    return this.selectedTicket_form.get('BookNumber')
  }
  get TicketNumber() {
    return this.selectedTicket_form.get('TicketNumber')
  }

  isSubmited = false
  get_Violation_by_ticketNumber() {
    let resultViolationList = []
    if (this.PublicOrganisationNumber.value != '841') {

      this.violationService.getViolationDetails(this.selectedTicket_form.value).subscribe(res => {
        if (res != null) {
          res.DateHappened = res?.mappedDetails?.DateHappened
          res.TimeHappened = res?.mappedDetails?.TimeHappened
          res.Type = res?.mappedDetails?.Type

          resultViolationList.push(res)
          this.isSubmited = false
          this.violationService.listViolationsSignal.set(resultViolationList)
          this.selectedTicket_form.reset()
          this.router.navigate(['/violations-list'])
        }
      })
    }
    else {
      this.sharedService.presentToast("مخالفه محرره خارج دولة الكويت")
    }

  }

}
