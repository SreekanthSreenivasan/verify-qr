import { Injectable } from '@angular/core';
import { NavigationEnd, Router, RouterEvent } from '@angular/router';
import { FirebaseAnalytics } from "@capacitor-community/firebase-analytics";
import { isPlatform } from '@ionic/angular';
import { filter } from 'rxjs';
import { environment } from 'src/environments/environment';
import "@capacitor-community/firebase-analytics"
@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {

  analyticsEnabled= true;
  constructor(public router:Router) {
    this.initFb();
    this.router.events.pipe(filter((e:any)=> e instanceof NavigationEnd)).subscribe((e:RouterEvent)=>{
      this.setScreenName(e.url)
    })
  }

  async initFb() {
    if (isPlatform('desktop')) {
      FirebaseAnalytics.initializeFirebase(environment.firebaseConfig)
    }
  }

  setUser(userId:any) {
    FirebaseAnalytics.setUserId({
      userId: userId,
    });
  }

  // setProperty(userDetails:any) {
  //   FirebaseAnalytics.setUserProperty({
  //     name: "framework",
  //     value: "angular",
  //   });
  // }

  logEvent() {
    FirebaseAnalytics.logEvent({
      name: "login",
      params: {
        method: "email"
      },
    })
  }

  setScreenName(url: string) {
    FirebaseAnalytics.setScreenName({
      screenName: "login",
      nameOverride: "LoginScreen",
    });
  }

  toggleAnalytics(){
    this.analyticsEnabled = !this.analyticsEnabled;
    FirebaseAnalytics.setCollectionEnabled({
      enabled :this.analyticsEnabled
    })
  }

  getAppId() {
    FirebaseAnalytics.getAppInstanceId();
  }

  resetData() {    
    FirebaseAnalytics.reset();
  }

  timeOut() {
    FirebaseAnalytics.setSessionTimeoutDuration({
      duration: 10000,
    });
  }
}
