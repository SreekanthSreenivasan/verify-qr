import { Injectable, signal } from '@angular/core';
import { DEFAULT_INTERRUPTSOURCES, Idle } from '@ng-idle/core';
import { Keepalive } from '@ng-idle/keepalive';
import { Router } from '@angular/router';
import { isPlatform } from '@ionic/angular';
import { App } from '@capacitor/app';
import { User } from '../models/person';
import { FirebaseAnalytics } from '@capacitor-community/firebase-analytics';
import { SharedService } from './shared-service.service';
import { StorageService } from './storage/storage.service';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  forgotPin: any; // for checking if user clicked forgot pin section
  timedOut = false;
  idleState = 'Not started.';
  lastPing?: Date = null;

  public isloggedin = signal<any | null>(new User());
  constructor(
    public idle: Idle,
    private keepalive: Keepalive,
    private router: Router,
    private sharedService: SharedService,
    private storageService: StorageService,
    private storage: StorageService,
  ) { }

  loggedIn() {
    return !!this.isloggedin();
  }

  startSessionTimeOut() {
    //here
    // sets an idle timeout of 5 seconds, for testing purposes.
    this.idle.setIdle(3600);

    this.idle.setTimeout(1);
    this.idle.setInterrupts(DEFAULT_INTERRUPTSOURCES);

    this.idle.onIdleEnd.subscribe(() => {
      this.idleState = 'No longer idle.';
      console.log('No longer idle.');
      this.reset();
    });
    this.idle.onTimeout.subscribe(() => {
      this.idleState = 'Timed out!';
      console.log('Timed out.');
      this.timedOut = true;
      //localStorage.clear();

      // if the user in the menu or any popUp and the application went to the background 
      //close everything before 
      this.sharedService.dismissPopover();
      this.sharedService.dismissLoading();

      this.isloggedin.set(null);
      this.reset();
      this.router.navigate(['/terms-of-use']);
    });
    this.idle.onIdleStart.subscribe(() => {
      this.idleState = "You've gone idle!";
      console.log('on idle starts');
      // this.childModal.show();
    });
    this.idle.onTimeoutWarning.subscribe((countdown) => {
      this.idleState = 'You will time out in ' + countdown + ' seconds!';
      console.log(countdown);
    });
    // sets the ping interval to 15 seconds
    this.keepalive.interval(3);
    this.keepalive.onPing.subscribe(() => (this.lastPing = new Date()));
    this.reset();
    this.sharedService.dismissLoading();
    this.startOnBoard()
  }

  async startOnBoard() {
    const onBoardSeen: any = await this.storage.getStorage('onBoard');
    if (onBoardSeen.value != 'true') {
      this.router.navigate(['/onboarding-intro']);
    }
    else {
      this.router.navigate(['/home']);
    }
  }

  reset() {
    this.idle.watch();
    this.idleState = 'Started.';
    this.timedOut = false;
  }

  stopSession() {
    this.idleState = 'Timed out!';
    this.timedOut = true;
    var ViolationList = localStorage.getItem('ViolationList');

    //localStorage.clear();
    localStorage.setItem('ViolationList', ViolationList); //to clear all except the ViolationList
    this.isloggedin.set(null);

    if (isPlatform('capacitor') && isPlatform('android')) {
      App.exitApp();
    } else {
      this.router.navigate(['/terms-of-use']);
    }
  }

  //======================================
  async setLoggedInUser(userId, currentUser, userExpiryDate, allTransactions, userPhoto) {
    let UserObj: User = {
      userId: userId,
      userFullName: currentUser?.ExportGqConcatPpArabicName?.WholeArabicName,
      civilIdNumber: currentUser?.ExportPermanentPerson?.CivilIdNumber,
      currentRank: currentUser?.ExportMoiPerson?.CurrentRank,
      jobTitle: currentUser?.ExportMoiPerson?.JobTitl,
      position: currentUser?.ExportMoiPerson?.Position,
      deparment: currentUser?.ExportMoiPerson?.CurrentWorkingDepartment,
      FileNumber: currentUser?.ExportMoiPerson?.FileNumber,
      Status: currentUser?.ExportMoiPerson?.Status,
      NationalNumber: currentUser?.ExportPermanentPerson?.NationalNumber,
      CreateViolationTickets:
        currentUser?.ExportUserAccessControl?.CreateViolationTickets,
      NameSearchAccess: currentUser?.ExportUserAccessControl?.NameSearchAccess,
      ViewPhotoAccess: currentUser?.ExportUserAccessControl?.ViewPhotoAccess,
      Roles: allTransactions,
      expiryDate: userExpiryDate,
      photo: userPhoto
    };

    this.storageService.setStorageEncrypted("userPhoto", userPhoto)
    this.storageService.setStorageEncrypted("userName", currentUser?.ExportGqConcatPpArabicName?.WholeArabicName)
    this.isloggedin.set(UserObj);
    //for seting user property for firebase
    FirebaseAnalytics.setUserProperty({
      name: "UserName",
      value: currentUser?.ExportGqConcatPpArabicName?.WholeArabicName,
    });
  }

  hasRole(role: string) {
    return this.isloggedin()?.Roles?.includes(role);
  }
}
