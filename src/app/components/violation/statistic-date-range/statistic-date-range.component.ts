import { DatePipe } from '@angular/common';
import { Arabic } from 'flatpickr/dist/l10n/ar';
import { AfterViewInit, Component, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import flatpickr from 'flatpickr';
import { ViolationService } from 'src/app/services/violation.service';
import { Router } from '@angular/router';
import { SharedService } from 'src/app/services/shared-service.service';
import { format } from 'date-fns';


@Component({
    selector: 'app-statistic-date-range',
    templateUrl: './statistic-date-range.component.html',
    styleUrls: ['./statistic-date-range.component.scss'],
    standalone: false
})
export class StatisticDateRangeComponent implements OnInit {


  selectedDate = ""
  today = new Date().toISOString();
  _fromDate
  _toDate

  showDatePopover = false
  @Output() showStatis = new EventEmitter<any>();
  constructor(public datePipe: DatePipe, private sharedService: SharedService) { }



  showDatePoppver() {
    this.showDatePopover = true;
  }

  ngOnInit() {
  }

  changedDate(dateSelected) {
    this._fromDate = format(dateSelected, "yyyyMMdd");
    this._toDate = format(dateSelected, "yyyyMMdd");
    this.selectedDate = format(dateSelected, "yyyy-MM-dd");
    this.showDatePopover = false

  }

  showStatistics() {
    if (this._fromDate != null && this._toDate != null) {
      let dateRange = {
        selected_FormDate: this._fromDate,
        selected_toDate: this._toDate
      }
      this.showStatis.emit(dateRange)
    }
    else {
      this.sharedService.presentToast("تأكد من التاريخ ")
    }
  }
}