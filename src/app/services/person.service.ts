import { Injectable, signal } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Person, personList } from '../models/person';
import { Router } from '@angular/router';
import { LoginService } from './login.service';
import { JwtService } from './jwt.service';
import { map, of, switchMap } from 'rxjs';
import { SharedService } from './shared-service.service';
import { LoaderService } from './loader.service';
import { ViolationService } from './violation.service';

@Injectable({
  providedIn: 'root',
})
export class PersonService {
  personSignal = signal<Person | null>(null);
  personListSignal = signal<any | null>(null);

  constructor(
    private router: Router,
    private _sharedService: SharedService,
    private loginService: LoginService,
    private jwtService: JwtService,
    private loaderService: LoaderService
  ) {}

  getPersonData(path, form) {
    return this.jwtService.callbackend(path, form).pipe();
  }

  getlistbyName(SearchByNameForm) {
    let GQBC;
    this.getPersonData(environment.searchByName, SearchByNameForm).subscribe(
      (result) => {
        if (result != null && result.attributes?.exitStateType == '3') {
          if (result?.ExportGroup?.row?.length > 1) {
            this.setPersonList(null, result);
          } else if (result?.ExportGroup?.row?.length == 1) {
            let SelectedPerson = result?.ExportGroup?.row[0];
            let personForm = {
              ImportPermanentPerson: {
                NationalNumber:
                  SelectedPerson.ExportGrpPersonEntry?.PersonNumber,
                CivilIdNumber: '',
              },
              ImportIdNumber: {
                Number: '',
              },
              ImportRequestForSearch: {
                GccCountryCode: '',
              },
              ImportAlienPassport: {
                PassportNo: '',
              },
            };
            this.getPersonDetails(personForm);
          }
        }
      }
    );
  }
  getPersonsList_RSAB(passportNo: string) {
    let personPassportForm = {
      ImportAlienPassport: {
        PassportNo: passportNo,
      },
    };

    this.getPersonData(
      environment.personPassportDetails,
      personPassportForm
    ).subscribe((RSABResult) => {
      if (RSABResult != null) {
        this.setPersonList(RSABResult, null);
      }
    });
  }

  getPerson_forVehicle(personRasedForm): Person {
    let person = new Person();
    this.getPersonData(environment.personId, personRasedForm).subscribe(
      (result) => {
        if (result != null && result != undefined) {
          person.PersonDetails = result?.['ExportPersonEntry'];
        }
      }
    );
    return person;
  }

  getIndicatorListDetails(person: Person, categoryName): any {
    let indicatorListForm = {
      ImportPersonEntry: {
        PersonType: person.PersonDetails.PersonType,
        PersonNumber: person.PersonDetails.PersonNumber,
      },
      ImportMainWorkSet: {
        CategoryName: categoryName,
      },
    };
    let indecatiorLst = [];
    return this.getPersonData(
      `${environment.personDetail}`,
      indicatorListForm
    ).pipe(
      map((result) => {
        if (
          result != null &&
          result != undefined &&
          result?.['ExportGroup']?.row != null
        ) {
          indecatiorLst = result?.['ExportGroup'].row;
        }
        return indecatiorLst;
      })
    );
  }

  getNationalitiesList() {
    let form = {
      command: 'DISPLAY',
    };

    return this.getPersonData(environment.nationalitiesList, form).pipe();
  }

  setPersonList(RSABResult: any, GQBCResult: any) {
    let pList = [];
    if (RSABResult != null) {
      RSABResult?.ExportList?.row?.forEach((p) => {
        if (p.ExportLsPersonEntry.PersonType == '1') {
          let newPerson = new personList();
          newPerson.civilID = p.ExportLsPersonEntry?.CivilId;
          newPerson.personNumber = p.ExportLsPersonEntry?.PersonNumber;
          newPerson.personName = p.ExportLsPersonEntry?.ArabicFullName;
          newPerson.nationlity = p.ExportLsPersonEntry?.Nationlity;
          newPerson.birthdate = p.ExportLsPersonEntry?.BirthDate;
          newPerson.sex = p.ExportLsPersonEntry?.Sex;
          pList.push(newPerson);
        }
      });
    } else if (GQBCResult != null) {
      GQBCResult?.ExportGroup?.row?.forEach((p) => {
        if (p.ExportGrpPersonEntry.PersonType == '1') {
          let newPerson = new personList();
          newPerson.civilID = p.ExportGrpPersonEntry?.CivilId;
          newPerson.personNumber = p.ExportGrpPersonEntry?.PersonNumber;
          newPerson.personName =
            p.ExportGrpPersonEntry?.Arabic1stName +
            ' ' +
            p.ExportGrpPersonEntry?.Arabic2ndName +
            ' ' +
            p.ExportGrpPersonEntry?.Arabic3rdName +
            ' ' +
            p.ExportGrpPersonEntry?.Arabic4thName +
            ' ' +
            p.ExportGrpPersonEntry?.ArabicFamilyName;
          newPerson.birthdate = p.ExportGrpPersonEntry?.BirthDate;
          newPerson.nationlity = p.ExportGrpNationality?.ArabicDescription;
          newPerson.sex = p.ExportGrpPersonEntry?.Sex;
          pList.push(newPerson);
        }
      });
    }
    if (pList?.length > 0) {
      this.personListSignal.set(pList);
      this.router.navigate(['/person-list']);
    } else {
      this._sharedService.presentToast('لا توجد بيانات');
    }
  }

  getPersonDetails(personRasedForm) {
    this.getPerson(personRasedForm).subscribe((personResult) => {
      if (personResult) {
        this.getPersonIndicators(personResult).subscribe((person) => {
          this.personSignal.set(person);
          this.router.navigate(['/person-profile']);
        });
      }
    });
  }

  getPerson(personRasedForm) {
    let person = new Person();
    return this.getPersonData(environment.personId, personRasedForm).pipe(
      map((result: any) => {
        if (result && result?.ExportWebServiceResponse?.ReturnCode == 1) {
          person.PersonDetails = result?.ExportPersonEntry;
          person.Address = result?.ExportInternalAddress;
          person.Apartment = result?.ExportApartment;
          person.CommunicationDetail = result?.ExportCommunicationDetail?.Value;
          if (
            person?.PersonDetails?.Sex?.trim() == 'ذكر' ||
            (person?.PersonDetails?.Sex?.trim() == 'أنثى' &&
              this.loginService.isloggedin().ViewPhotoAccess == 'Y')
          ) {
            if (person?.PersonDetails?.Nationlity == 'الكويت') {
              this.getPassportPhoto(person.PersonDetails.CivilId).subscribe(
                (ImgResult) => {
                  person.personImg = ImgResult;
                }
              );
            } else
              this.getBiometricPhoto(
                person.PersonDetails?.PersonType,
                person.PersonDetails?.PersonNumber
              ).subscribe((ImgResult) => {
                person.personImg = ImgResult;
              });
          }
          return person;
        } else {
          return null;
        }
        //========================================================================================
      })
    );
  }

  getPassportPhoto(CivilId) {
    // getPersonPhoto(CivilId){
    let passportImg = '';
    if (CivilId || CivilId?.trim() != '' || CivilId?.trim() != '0') {
      let photoForm = {
        InputPassportSet: {
          CivilId: CivilId.trim(), //CivilId
        },
      };
      return this.getPersonData(environment.photo, photoForm).pipe(
        map((result: any) => {
          if (result != null && result?.Response?.ResponseCode == 1) {
            if (
              result.PassportSet?.PassportImage != null ||
              result.PassportSet?.PassportImage != ''
            ) {
              passportImg =
                'data:image/jpg;base64,' +
                atob(result.PassportSet?.PassportImage);
            }
          }
          return passportImg;
        })
      );
    }
  }
  getBiometricPhoto(personType, personNumber) {
    //==========================biometric==========================================================
    let personForm = {
      ImportPersonEntry: {
        PersonType: personType,
        PersonNumber: personNumber.toString(),
      },
    };
    let personImg = '';
    return this.getPersonData(environment.Person_photo, personForm).pipe(
      map((result: any) => {
        if (result.PersonalData?.Photo != null) {
          // person.biometricPerson_Img = 'data:image/jpg;base64,' + result.PersonalData?.Photo
          personImg = 'data:image/jpg;base64,' + result.PersonalData?.Photo;
        }
        return personImg;
      })
    );
  }

  //===========================================================================================================================================

  public getDisabledList(person) {
    return this.jwtService
      .callDisabled_backend(
        environment.disabledURL,
        person.PersonDetails.CivilId.trim()
      )
      .pipe(
        map((result) => {
          if (result && result.WSMessage == 'Record Found') {
            person.DisabilitiesInfo = result;
          }
          return person;
        })
      );
  }

  public check_DisabledParking_permit(civilID) {
    return this.jwtService
      .callDisabled_backend(environment.disable_CarPlateStatus, civilID)
      .pipe(
        map((result) => {
          if (
            result &&
            result.CheckCarPlateStatusResult?.WSMessage == 'Record Found' &&
            result.CheckCarPlateStatusResult?.CarplatestatusEn == 'Active'
          ) {
            return true;
          } else return false;
        })
      );
  }

  public checkPersonMarineCraft(person) {
    let marineForm = {
      ImportPermanentPerson: {
        CivilIdNumber: person.PersonDetails.CivilId.trim(),
      },
    };
    return this.jwtService
      .callbackend(environment.marineCraftListByCivilId, marineForm)
      .pipe(
        map((res: any) => {
          if (res) {
            person.marineCrafts = res?.ExportGroup?.row;
          }
          return person;
        })
      );
  }

  public checkPersonMarineCraft_License(person) {
    let marineForm = {
      ImportPermanentPerson: {
        CivilIdNumber: person.PersonDetails.CivilId.trim(),
      },
    };
    return this.jwtService
      .callbackend(environment.marineDrivingLicense, marineForm)
      .pipe(
        map((res: any) => {
          console.log('checkPersonMarineCraft_License', res);
          if (res && res?.Response?.ReturnCode == '1') {
            let newlicesnseDetails = {
              IssueDate: res?.Response?.IssueDate,
              ExpiryDate: res?.Response?.ExpiryDate,
              LicTypCode: res?.Response?.LicTypCode,
              LicTypDesc: res?.Response?.LicTypDesc,
            };
            person.marineDrivingLicense = newlicesnseDetails;
          }
          return person;
        })
      );
  }

  // changed it as switchmap
  public getPersonIndicators(person) {
    if (
      person.PersonDetails?.PersonType != null &&
      person.PersonDetails?.PersonNumber != null
    ) {
      const indicatorPersonForm = {
        ImportPersonEntry: {
          PersonType: person.PersonDetails.PersonType,
          PersonNumber: person.PersonDetails.PersonNumber,
        },
      };

      const observable$ = this.getPersonData(
        environment.personIndicator,
        indicatorPersonForm
      ).pipe(
        switchMap((result) => {
          if (result != null && result != undefined) {
            person.PersonRSAC = result;
            person.PermissionsDetails =
              result?.['ExportGroupDrvPermissions']?.row;
            person.PersonDetails.Occupation =
              result?.['ExportPersonEntry']?.Occupation?.trim();
            person.PersonDetails.sponsor =
              result?.['ExportGqConcatPpArabicName']?.WholeArabicName?.trim();

            if (person.PersonRSAC?.ExportList?.row?.length > 0) {
              person.PersonRSAC?.ExportList?.row?.filter(
                (element: any, index) => {
                  if (index == 0) {
                    person.Person_BgColor =
                      'bg' + element?.ExportLstMainWorkSet?.Color?.trim();
                  }
                }
              );
            } else {
              person.Person_BgColor = 'bgGreen';
            }
          }

          return this.getDisabledList(person).pipe(
            switchMap((Dresult) =>
              this.checkPersonMarineCraft(Dresult).pipe(
                switchMap((MarineResult) =>
                  this.checkPersonMarineCraft_License(MarineResult).pipe(
                    map((resultPerson) => resultPerson)
                  )
                )
              )
            )
          );
        })
      );

      return this.loaderService.wrapWithLoader(observable$);
    }

    return this.loaderService.wrapWithLoader(of(person));
  }
  searchByVisaNumber(visaNumber: string) {
    const path = environment.personVisaDetails;
    const body = {
      InputParameters: {
        VisaNumber: visaNumber,
      },
    };

    return this.getPersonData(path, body);
  }
}
