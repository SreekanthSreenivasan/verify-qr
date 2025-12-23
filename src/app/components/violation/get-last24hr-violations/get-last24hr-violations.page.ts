import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { IonicSlides } from '@ionic/angular';
import { SharedService } from 'src/app/services/shared-service.service';
import { VehicleService } from 'src/app/services/vehicle.service';
import { ViolationService } from 'src/app/services/violation.service';

@Component({
  selector: 'app-get-last24hr-violations',
  templateUrl: './get-last24hr-violations.page.html',
  styleUrls: ['./get-last24hr-violations.page.scss'],
  standalone: false
})
export class GetLast24hrViolationsPage implements OnInit {
  swiperModules = [IonicSlides];
  violationsLst
  filterTerm = ''
  goToCreateViolation = ''
  constructor(private vehicleService: VehicleService, private router: Router, private location: Location, private route: ActivatedRoute, private violationService: ViolationService, private sharedService: SharedService) {


    this.violationsLst = this.vehicleService.latestViolationsSignal()
    this.sharedService.dismissLoading()

  }

  ngOnInit() {

    let vType = this.router.getCurrentNavigation().extras?.queryParams?.type
    switch (vType) {
      case 'direct':
        this.goToCreateViolation = '/direct-violation'
        break;
      case 'indirect':
        this.goToCreateViolation = '/indirect-violation'
        break;
    }

  }
  filterChanged(e) {
    this.filterTerm = e
  }
  showDetails(selectedTicket) {
    let TicketNumber = selectedTicket?.ExportGrpKuwaitViolationDetails?.TicketNumber
    this.violationService.inquireViolationImage(selectedTicket.ExportGrpKuwaitViolationDetails?.Year, selectedTicket.ExportGrpKuwaitViolationDetails?.TicketNumber, selectedTicket.ExportGrpKuwaitViolationDetails?.BookNumber, selectedTicket.ExportGrpKuwaitViolationDetails?.PublicOrgNumber).subscribe(result => {
      selectedTicket.violationImgs = result
    })
    if (document.getElementById("details_" + TicketNumber)?.classList.contains("hideDetailsRow")) {
      document.getElementById("details_" + TicketNumber)?.classList.remove("hideDetailsRow");
      document.getElementById("details_" + TicketNumber)?.classList.add("showDetailsRow");
    }

    else {
      document.getElementById("details_" + TicketNumber)?.classList.remove("showDetailsRow");
      document.getElementById("details_" + TicketNumber)?.classList.add("hideDetailsRow");
    }


  }
  createNewViolation() {
    this.router.navigate([this.goToCreateViolation]);
  }
  goBack() {
    this.location.back()
  }
  showImage(image) {
    if (image) {
      this.sharedService.showImage('data:image/jpg;base64,' + image)
    }
  }

  goToMap(location) {
    this.sharedService.showOnlyMap = true;
    this.sharedService.showOnlyMapCordinates = location.ExportGrpKuwaitViolationDetails?.PlaceOfViolation;
    this.router.navigate(['/location-map'], {
      state: { pageTitle: 'مكان المخالفة' }
    });
  }
}
