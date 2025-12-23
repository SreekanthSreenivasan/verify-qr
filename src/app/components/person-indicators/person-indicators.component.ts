import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { PersonService } from 'src/app/services/person.service';

@Component({
    selector: 'app-person-indicators',
    templateUrl: './person-indicators.component.html',
    styleUrls: ['./person-indicators.component.scss'],
    standalone: false
})
export class PersonIndicatorsComponent implements OnInit {

  @Input() personIndicatorList
  @Input() personObj
  selectedIndicatorColor
  selectedIndicatorTitle
  indicatorDetailList
  marineDrivingLicenseDetails: any
  openIndicatorDetailList = false
  openMarineCraftLicense = false
  constructor(private personService: PersonService) { }

  ngOnInit() {
    this.personIndicatorList = this.personIndicatorList ? this.personIndicatorList : []
    if (this.personObj?.marineDrivingLicense != null) {
      this.personIndicatorList.push({
        "ExportLstMainWorkSet": {
          "SecurityStatus": "رخصة القيادة البحرية",
          "CategoryName": 'marineDrivingLicense',
          "Color": 'BLUE'
        }
      })
    }
    console.log(this.personIndicatorList)
  }
  ShowIndicatorList(obj) {
    this.openIndicatorDetailList = false
    this.openMarineCraftLicense = false

    if (obj?.ExportLstMainWorkSet?.SecurityStatus.trim() == "رخصة القيادة البحرية") {
      this.marineDrivingLicenseDetails = this.personObj.marineDrivingLicense
      this.selectedIndicatorColor = obj?.ExportLstMainWorkSet.Color.trim()
      this.selectedIndicatorTitle = obj?.ExportLstMainWorkSet?.SecurityStatus?.trim()
      this.openMarineCraftLicense = true;
    }
    else if (obj?.ExportLstMainWorkSet?.SecurityStatus?.trim() != 'حكم حبس  غير نهائي') {

      this.selectedIndicatorColor = obj?.ExportLstMainWorkSet.Color.trim()
      this.selectedIndicatorTitle = obj?.ExportLstMainWorkSet?.SecurityStatus?.trim()
      this.personService.getIndicatorListDetails(this.personObj, obj.ExportLstMainWorkSet.CategoryName.trim()).subscribe(x => {
        this.indicatorDetailList = x
        this.openIndicatorDetailList = true;
      })
    }

  }
  closeIndicatorDetailList() {
    this.indicatorDetailList = [];
    this.marineDrivingLicenseDetails = ''
    this.openIndicatorDetailList = false;
    this.openMarineCraftLicense = false
  }
}
