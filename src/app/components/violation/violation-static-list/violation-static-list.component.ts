import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonicSlides, NavController } from '@ionic/angular';
import { JwtService } from 'src/app/services/jwt.service';
import { LoginService } from 'src/app/services/login.service';
import { SharedService } from 'src/app/services/shared-service.service';
import { ViolationService } from 'src/app/services/violation.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-violation-static-list',
  templateUrl: './violation-static-list.component.html',
  styleUrls: ['./violation-static-list.component.scss'],
  standalone: false
})
export class ViolationStaticListComponent implements OnInit {
  swiperModules = [IonicSlides];
  @Input() filterTerm = ''
  @Input() statList: any

  @Input() ExportNextFixed_BookYear
  @Input() ExportNextFixed_TicketNumber
  @Input() fromDate
  @Input() toDate
  @Input() showRangeDetails
  @Input() loadDataCommand = ''
  currentUser
  captureby = ''
  total_violationsCount

  constructor(private backendService: JwtService, private violationService: ViolationService, private loginService: LoginService, public sharedService: SharedService, private router: Router, private navController: NavController
  ) { }

  ngOnInit() {
    this.currentUser = this.loginService.isloggedin();
    this.total_violationsCount = this.statList?.length;
  }

  filterChanged(e) {
    this.filterTerm = e
  }
  badgeClass(status): string {
    switch (status) {
      case 'تحقيق':
        return 'badge-phoenix-info';
      case 'منتهية':
        return 'badge-phoenix-secondary';
      case 'تحصيل':
        return 'badge-phoenix-success';
      case 'ملغية':
        return 'badge-phoenix-danger';
      case 'إدعاء':
        return 'badge-phoenix-warning';
    }
  }

  showDetails(selectedTicket) {
    let TicketNumber = selectedTicket?.ExportGrpFixedPenaltyTicket?.TicketNumber
    let showDetailsForm = {
      "ImportViolationDocument": {
        "BookNumber": selectedTicket.ExportGrpViolationDocument?.BookNumber,
        "BookYear": selectedTicket.ExportGrpViolationDocument?.BookYear
      },
      "ImportPublicOrganisation": {
        "Number": selectedTicket?.ExportGrpPublicOrganisation?.Number
      },
      "ImportFixedPenaltyTicket": {
        "TicketNumber": selectedTicket?.ExportGrpFixedPenaltyTicket?.TicketNumber,
        "BookYear": selectedTicket?.ExportGrpFixedPenaltyTicket?.BookYear
      }
    }

    if (document.getElementById("details_" + TicketNumber)?.classList.contains("hideDetailsRow")) {
      this.backendService.callbackend(environment.violationDetails, showDetailsForm).subscribe(result => {
        selectedTicket.ViolaterVehicel = result?.ExportVehicleType?.Make + " " + result?.ExportVehicleType?.Model + " " + result?.ExportVehicleStaticInformation?.MajorColor + " " + result?.ExportVehicleStaticInformation?.YearOfManufacture;
        selectedTicket.ViolaterName = result?.ExportViolatorPermanentPerson?.ArabicFirstName + ' ' +
          result?.ExportViolatorPermanentPerson?.ArabicSecondName + ' ' +
          result?.ExportViolatorPermanentPerson?.ArabicThirdName + ' ' +
          result?.ExportViolatorPermanentPerson?.ArabicFourthName + ' ' +
          result?.ExportViolatorPermanentPerson?.ArabicFamilyName;
        selectedTicket.ViolationsRow = result?.ExportGroup?.row;
        selectedTicket.PlaceOfViolation = result?.ExportFixedPenaltyTicket?.PlaceOfViolation;

        if (result?.ExportGrpOfficerPermanentPerson?.NationalNumber) {
          this.captureby = result?.ExportGrpOfficerPermanentPerson?.NationalNumber + '-' + result?.ExportGrpOfficerFormatName?.FormattedName
        }
        else {
          this.captureby = this.currentUser?.NationalNumber + '-' + this.currentUser?.userFullName
        }

        this.violationService.inquireViolationImage(result.ExportFixedPenaltyTicket?.BookYear, result.ExportFixedPenaltyTicket?.TicketNumber, result.ExportViolationDocument?.BookNumber, result.ExportTicketPublicOrganisation?.Number).subscribe(result => {
          selectedTicket.violationImgs = result
        })

        document.getElementById("details_" + TicketNumber)?.classList.remove("hideDetailsRow");
        document.getElementById("details_" + TicketNumber)?.classList.add("showDetailsRow");


      })
    }
    else {
      document.getElementById("details_" + TicketNumber)?.classList.remove("showDetailsRow");
      document.getElementById("details_" + TicketNumber)?.classList.add("hideDetailsRow");
    }


  }



  loadData(event) {

    if (this.ExportNextFixed_BookYear != '0' && this.ExportNextFixed_TicketNumber != "0") {
      this.violationService.showStatistics(this.fromDate, this.toDate, this.ExportNextFixed_BookYear, this.ExportNextFixed_TicketNumber != "0", this.loadDataCommand).subscribe(result => {
        if (result?.ExportWebServiceResponse?.ReturnCode == 1) {
          this.ExportNextFixed_BookYear = result?.ExportNextFixedPenaltyTicket?.BookYear
          this.ExportNextFixed_TicketNumber = result?.ExportNextFixedPenaltyTicket?.TicketNumber
          this.statList = result?.ExportGroupTickets?.row;
          for (let index = 0; index < 20; index++) {
            this.statList.push(result?.ExportGroupTickets?.row)
          }
        }
      })
    }
    event.target.disabled = (this.ExportNextFixed_BookYear == '0' && this.ExportNextFixed_TicketNumber == "0")
  }

  async showImage(image) {
    if (image) {
      await this.sharedService.showImage('data:image/jpg;base64,' + image);
    }
  }


  goToMap(location) {
    this.sharedService.showOnlyMap = true;
    this.sharedService.showOnlyMapCordinates = location.PlaceOfViolation;
    this.router.navigate(['/location-map'], {
      state: { pageTitle: 'مكان المخالفة' }
    });
  }

}
