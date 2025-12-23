import { DatePipe, Location } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnInit,
  ViewChild,
} from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import {
  InfiniteScrollCustomEvent,
  NavController,
  PickerColumn,
  PickerController,
} from '@ionic/angular';
import { Person } from 'src/app/models/person';
import { Vehicle } from 'src/app/models/vehicle';
import { SharedService } from 'src/app/services/shared-service.service';
import { ViolationService } from 'src/app/services/violation.service';
import { format } from "date-fns";

@Component({
  selector: 'app-create-violation',
  templateUrl: './create-violation.component.html',
  styleUrls: ['./create-violation.component.scss'],
  standalone: false
})
export class CreateViolationComponent implements OnInit, AfterViewInit {
  selectedRadioLicType: string;
  isMenuOpen = false;
  constructor(
    private _formBuilder: FormBuilder,
    private pickerCtrl: PickerController,
    private router: Router,
    private violationService: ViolationService,
    private navController: NavController,
    private location: Location,
    private sharedService: SharedService,
    private datePipe: DatePipe,
  ) {

    this.update_ViolationstypeList();
    if (this.violationService.selectedLocationSignal()) {
      this.selectedLocation = this.violationService.selectedLocationSignal()?.lat + "," + this.violationService.selectedLocationSignal()?.long
      this.violationRasedForm.controls['PlaceOfViolationFull'].setValue(
        this.violationService.selectedLocationSignal()?.administrativeArea +
        ' ' +
        this.violationService.selectedLocationSignal()?.arabicAddress
      );
      this.violationRasedForm.controls['PlaceOfViolation'].setValue(this.violationService.selectedLocationSignal()?.lat + "," + this.violationService.selectedLocationSignal()?.long);
    }
  }
  async ngAfterViewInit(): Promise<void> {
  }

  ngOnInit() {
    console.log("violatedVehicle", this.violatedVehicle)
    this.GCC_validation = this.violatedVehicle?.VehicleInfo?.VehicleType == 'F' ? true : false;
  }


  filterChanged(e) {
    this.filterTerm = e
  }

  get errorControl() {
    return this.violationRasedForm.controls;
  }

  filterTerm: string = '';
  disabled = true;
  selectedLocation = '';
  vehicleType;
  vehicleIndicators;
  vehicleList = [];

  @Input() violaterPerson: Person;
  @Input() violatedVehicle: Vehicle;

  vehicleIndicatorsList;
  violation_TypeList = [];
  imgLst = [];

  vehicleSpeed = [];
  speedLimit = [];

  selectedDate = ''
  selectedTime = ''
  today = format(new Date(), "yyyy-MM-dd'T'HH:mm:ss.SSS");

  isViolationsModalOpen = false;
  ViolationType_selected: any = [];
  showAttachments = false;

  violation_OverSpeed = null;
  showDateRow = false;

  speed_Error = false;
  evidence_validation = false;
  GCC_validation = false
  speedLimitationError = '';

  regex = /^[\u0600-\u06FF0-9]*$/;
  arabicValidation(event: any) {
    let inputChar = String.fromCharCode(event.charCode);

    if (!this.regex.test(inputChar)) {
      // invalid character, prevent input
      event.preventDefault();
    }
  }

  filterChar(e) {
    let FilterInput = e.target.value
    if (!this.regex.test(FilterInput)) {
      e.target.value = ''
    }
  }

  violationRasedForm = this._formBuilder.group({
    PlaceOfViolation: ['', [Validators.required]],
    VehicleSpeed: [0, [Validators.maxLength(3)]],
    SpeedLimit: [0, [Validators.maxLength(3)]],
    ViolationsList: ['', [Validators.required]],
    ReportAttachment: [''],
    DriversLicenseAttachment: [''],
    VehicleLicenseAttachment: [''],
    VehiclePlatesAttachment: [''],
    DateHappened: [''],
    TimeHappened: [''],
    violatorSays: [''],
    PlaceOfViolationFull: ['', [Validators.required]],
    selectedlic: ['']
  });




  showDatePoppver() {
    this.violationRasedForm.controls['DateHappened'].addValidators([
      Validators.required,
    ]);
    this.violationRasedForm.controls['TimeHappened'].addValidators([
      Validators.required,
    ]);
    this.showDateRow = true;
    //this.openSelectDate = true;
  }

  changedDate(e) {
    this.selectedDate = format(e, "yyyy-MM-dd");
    this.selectedTime = e;
    this.violationRasedForm.controls['DateHappened'].setValue(format(e, "yyyyMMdd"))
    this.violationRasedForm.controls['TimeHappened'].setValue(format(e, 'HHmmss'))
    this.showDateRow = false
  }
  clearDate() {
    this.selectedDate = ''
    this.selectedTime = ''
    this.violationRasedForm.controls['DateHappened'].removeValidators([
      Validators.required,
    ]);
    this.violationRasedForm.controls['DateHappened'].setValue('');
    this.violationRasedForm.controls['TimeHappened'].removeValidators([
      Validators.required,
    ]);
    this.violationRasedForm.controls['TimeHappened'].setValue('');
    //this.showDateRow = false
  }

  //check if you can open the speed section based on the selected violation is speed violation
  // if there is speed violation over speed variable is not null
  displaySpeeds() {
    if (
      this.violation_OverSpeed != null ||
      this.violation_OverSpeed != undefined
    ) {
      for (let i = 45; i <= 300; i++) {
        if (i <= 120) {
          this.vehicleSpeed.push({ text: i, value: i, selected: false });
          this.speedLimit.push({ text: i, value: i, selected: false });
        } else if (i > 120) {
          this.vehicleSpeed.push({ text: i, value: i, selected: false });
        }
      }
      let columns: PickerColumn[] = [

        {
          name: 'vehicleSpeed',
          options: this.vehicleSpeed,
          cssClass: 'Speedinput',
        },
        {
          name: 'speedLimit',
          options: this.speedLimit,
          cssClass: 'SpeedLimitinput',
        },
      ];

      this.openPicker(columns);
    }
  }

  async openPicker(columns) {
    const picker = await this.pickerCtrl.create({
      cssClass: "spinners",
      columns: columns,
      buttons: [
        {
          text: '',
          role: 'cancel',
        },
        {
          text: 'تم',
          handler: (value) => {
            this.violationRasedForm.controls['VehicleSpeed'].setValue(
              value?.vehicleSpeed?.value,
            );
            this.violationRasedForm.controls['SpeedLimit'].setValue(
              value?.speedLimit?.value,
            );

            this.SpeedChanges();
          },
        },
      ],

    });
    if (
      this.violationRasedForm.controls['VehicleSpeed'].value == 80 &&
      this.violationRasedForm.controls['SpeedLimit'].value == 80
    ) {
      picker.columns[1].selectedIndex = 35; // Here's the magic
      picker.columns[0].selectedIndex = 35;
    } else {
      picker.columns[1].selectedIndex =
        this.violationRasedForm.controls['SpeedLimit'].value - 45; // Here's the magic
      picker.columns[0].selectedIndex =
        this.violationRasedForm.controls['VehicleSpeed'].value - 45;
    }
    await picker.present();

  }

  isSubmitted = false;

  onViolationSubmit() {

    this.violationRasedForm.controls['ViolationsList'].setValue(
      this.ViolationType_selected,
    );
    //  && !this.GCC_validation
    if (this.violationRasedForm.valid && this.speedLimitationError == '' && !this.speed_Error && !this.evidence_validation) {
      this.isSubmitted = true;
      this.violationService.SetViolationformSubject(
        this.violationRasedForm.value,
        this.violaterPerson,
        this.violatedVehicle,
      );
      // this.violationRasedForm.reset()
      this.router.navigate(['/confirmation-violation']);
    }
  }

  loading = false;
  async showViolationsModal() {
    //reading the violations from the json file
    this.update_ViolationstypeList();
    this.isViolationsModalOpen = true;
  }

  async refresh_ViolationstypeList(event: any) {
    await this.violationService.getviolationTypesList()
    this.loading = false;
    setTimeout(() => {
      (event as InfiniteScrollCustomEvent).target.complete();
    }, 500);
  }
  async update_ViolationstypeList() {
    if (!localStorage.getItem("ViolationList")) {
      await this.violationService.getviolationTypesList()
    }
    this.violation_TypeList = JSON.parse(localStorage.getItem("ViolationList"));

    this.loading = false;
  }

  onWillDismiss() {
    this.violationRasedForm.controls['ViolationsList'].setValue(
      this.ViolationType_selected,
    );
    this.speedViolationCheck();
    this.evidenceViolationCheck();
    this.isViolationsModalOpen = false;
  }

  async onSelectOption(option) {
    const isSelected = this.isOptionSelected(option);
    if (!isSelected && this.ViolationType_selected.length >= 5) {
      this.sharedService.presentToast('لقد وصلت للحد الاقصى من اختيار المخالفات');
      return;
    }
    else if (!this.licenseVAlidationCheck(option)) {
      this.sharedService.presentToast('المخالف لديه رخصة قيادة');
      return;
    }

    if (!isSelected) {
      // Select the option
      this.addViolation(option);
    } else {
      // Deselect the option
      const index = this.ViolationType_selected.findIndex(
        (violation) => violation?.ExportGrpViolationTypeViolationType?.Code === option?.ExportGrpViolationTypeViolationType?.Code
      );
      if (index !== -1) {
        this.ViolationType_selected.splice(index, 1);
      }
    }
  }


  onCheckboxChange(event: any, option: any) {
    if (!this.licenseVAlidationCheck(option)) {
      event.target.checked = false
      event.detail.checked = false
    }

  }
  isOptionSelected(option): boolean {
    return this.ViolationType_selected.some(
      (violation) => violation?.ExportGrpViolationTypeViolationType?.Code == option?.ExportGrpViolationTypeViolationType?.Code
    );
  }

  addViolation(option) {
    this.ViolationType_selected.push(option);
    this.violationRasedForm.controls['ViolationsList'].setValue(
      this.ViolationType_selected)
  }

  licenseVAlidationCheck(violation): boolean {
    if (violation?.ExportGrpViolationTypeViolationType?.Code == 1 && (this.violaterPerson?.PersonRSAC?.ExportListDls?.row?.length > 0 && this.violaterPerson?.PersonRSAC?.ExportListDls?.row != undefined))
      return false
    else
      return true
  }


  licTypeOpen = false
  chooseLicType() {
    if (this.violationRasedForm.controls['DriversLicenseAttachment'].value || this.violationRasedForm.controls['DriversLicenseAttachment'].value == 'true')
      this.licTypeOpen = true
    else {
      this.violationRasedForm.controls['selectedlic'].setValue('')
      this.licTypeOpen = false;
      this.selectedRadioLicType = '';
    }
  }
  onlicTypeDismiss() {
    this.licTypeOpen = false
  }
  licTypeChange(value) {
    this.selectedRadioLicType = value;
    this.violationRasedForm.controls['selectedlic'].setValue(this.selectedRadioLicType)
  }
  // remove the violation from the violation list
  removeViolation(option) {
    if (option) {
      const index: number = this.ViolationType_selected.indexOf(option);
      if (index !== -1) {
        this.ViolationType_selected.splice(index, 1);
      }
    }
    this.violationRasedForm.controls['ViolationsList'].setValue(
      this.ViolationType_selected,
    );
    this.speedViolationCheck();
    this.evidenceViolationCheck();
  }

  //check if the violation must have images
  evidenceViolationCheck() {
    if (this.ViolationType_selected?.length > 0 && !this.isImageAdded) {
      this.evidence_validation = this.ViolationType_selected?.find((violation) => {
        if (violation?.ExportGrpViolationTypeViolationType?.EvidenceFlag?.trim() == 'Y') {
          return violation
        }
      });
    } else {
      this.evidence_validation = false;
    }
  }
  isImageAdded: boolean = false;
  imageAdded(isImageAdded) {
    this.isImageAdded = isImageAdded
    this.evidence_validation = !isImageAdded
    this.GCC_validation = this.violatedVehicle?.VehicleInfo?.VehicleType == 'F' ? !isImageAdded : false;
  }

  // chech if the selected violation is speed violation
  // by checking the overspeed variable
  speedViolationCheck() {
    if (this.ViolationType_selected?.length > 0) {
      //loop on seleected violations if speed exist so should set with 80 then break the loop
      this.ViolationType_selected?.every((violation) => {
        if (
          violation?.ExportGrpViolationTypeViolationType?.OverSpeed?.trim() !=
          '0'
        ) {
          this.violation_OverSpeed = parseInt(
            violation?.ExportGrpViolationTypeViolationType?.OverSpeed?.trim(),
          );

          this.violationRasedForm.controls['VehicleSpeed'].setValue(80);
          this.violationRasedForm.controls['SpeedLimit'].setValue(80);
          this.speed_Error = true;
          return false;
        } else {
          this.violation_OverSpeed = null;
          this.violationRasedForm.controls['VehicleSpeed'].setValue(0);
          this.violationRasedForm.controls['SpeedLimit'].setValue(0);
          return true;
        }
      });
    } else {
      this.violation_OverSpeed = null;
      this.violationRasedForm.controls['VehicleSpeed'].setValue(0);
      this.violationRasedForm.controls['SpeedLimit'].setValue(0);
    }
    // to update the Speed error messages
    this.SpeedChanges();
  }

  SpeedChanges() {
    // check the validations of the speed
    let vehicleSpeed = this.violationRasedForm.controls['VehicleSpeed'].value;
    let speedLimit = this.violationRasedForm.controls['SpeedLimit'].value;

    if (vehicleSpeed != 0 && speedLimit != 0) {
      if (vehicleSpeed < speedLimit) {
        this.speed_Error = true;
      } else {
        this.speed_Error = false;
        let SpeedDiffrence = vehicleSpeed - speedLimit;
        switch (this.violation_OverSpeed) {
          case 20: {
            // "ArabicDescription": "تجاوز السرعة بما لا يزيد عن 20 ك م",
            //  "OverSpeed": "20"
            SpeedDiffrence > 0 && SpeedDiffrence <= 20
              ? (this.speedLimitationError = '')
              : (this.speedLimitationError =
                'تأكد من ان الفرق بين السرعتين لا يزيد عن 20 كم ');

            break;
          }
          case 30: {
            // "ArabicDescription": "تجاوز السرعة بما يزيد عن 30 ك م"
            // "OverSpeed": "30"
            SpeedDiffrence > 30 && SpeedDiffrence <= 40
              ? (this.speedLimitationError = '')
              : (this.speedLimitationError =
                'تأكد من ان الفرق بين السرعتين اكبر من 30 ولا يزيد عن 40 كم ');
            break;
          }
          case 40: {
            // "ArabicDescription": "تجاوز السرعة بما يزيد عن 40 ك م"
            // "OverSpeed": "40"
            SpeedDiffrence > 40 && SpeedDiffrence <= 50
              ? (this.speedLimitationError = '')
              : (this.speedLimitationError =
                'تأكد من ان الفرق بين السرعتين اكبر من 40 ولا يزيد عن 50 كم ');
            break;
          }
          case 50: {
            // "ArabicDescription": "تجاوز السرعة بما يزيد عن 50 ك م",
            //   "OverSpeed": "50"
            SpeedDiffrence > 50 && SpeedDiffrence <= 60
              ? (this.speedLimitationError = '')
              : (this.speedLimitationError =
                'تأكد من ان الفرق بين السرعتين اكبر من 50 ولا يزيد عن 60 كم ');
            break;
          }
          case 60: {
            // "ArabicDescription": "تجاوز السرعة بما يزيد عم 60 ك م",
            //   "OverSpeed": "60",
            SpeedDiffrence > 60 && SpeedDiffrence <= 70
              ? (this.speedLimitationError = '')
              : (this.speedLimitationError =
                'تأكد من ان الفرق بين السرعتين اكبر من 60 ولا يزيد عن 70 كم ');
            break;
          }
          case 70: {
            // "ArabicDescription": "تجاوز السرعة بما يزيد عم 70 ك م",
            // "OverSpeed": "70",
            SpeedDiffrence > 70
              ? (this.speedLimitationError = '')
              : (this.speedLimitationError =
                'تأكد من ان الفرق بين السرعتين يزيد عن 70 كم ');
            break;
          }
          case 888: {
            // "ArabicDescription": "تجاوزالسرعة بما يزيدعن 20 ك م"
            // "OverSpeed": "888"
            SpeedDiffrence > 20 && SpeedDiffrence <= 30
              ? (this.speedLimitationError = '')
              : (this.speedLimitationError =
                'تأكد من ان الفرق بين السرعتين اكبر من 20 ولا يزيد عن 30 كم ');
            break;
          }
          default: {
            this.speedLimitationError = '';
            break;
          }
        }
      }
    } else {
      if (vehicleSpeed < speedLimit) {
        this.speed_Error = true;
      } else {
        this.speed_Error = false;
        this.speedLimitationError = '';
      }
    }
  }

  goback() {
    this.violationService.clearViolationSubjects()
    this.navController.setDirection('back', true, 'back');
    this.location.back();
  }

  openMap() {
    this.navController.navigateBack(['/location-map'], {
      state: { pageTitle: 'رصد مخالفة مرور مباشرة' }
    });
  }
}