import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { Observable } from 'rxjs';
import { LoginService } from '../services/login.service';
import { PersonService } from '../services/person.service';
import { VehicleService } from '../services/vehicle.service';
import { Geolocation } from '@capacitor/geolocation';
import {
  AndroidSettings,
  IOSSettings,
  NativeSettings,
} from 'capacitor-native-settings';
import { isPlatform } from '@ionic/angular';

@Injectable({
  providedIn: 'root',
})
export class ViolationAuthGuard implements CanActivate {
  currentUrl: string;
  constructor(
    private router: Router,
    private personService: PersonService,
    private vehicleService: VehicleService,
    private loginService: LoginService,
  ) {
    this.currentUrl = this.router.url;
  }

  async canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ): Promise<boolean | UrlTree> {
    // Check if location permission is granted
    const isLocationPermissionGranted = await this.checkLocationPermission();

    if (isLocationPermissionGranted) {
      //  console.log('here',this.personService.getPersonSubject, this.vehicleService.getSelectedVehicleSubject)
      // Location permission granted, proceed with the guard logic
      if (this.personService.personSignal() != null || this.vehicleService.SelectedVehicleSignal() != null || this.currentUrl == '/violations-list' || this.currentUrl == 'get-last24hr-violations') {
        return true;
      } else {
        if (
          this.loginService?.isloggedin() != null &&
          this.loginService?.isloggedin().userId != ''
        ) {
          this.router.navigate(['home']);
          return true;
        } else {
          this.router.navigate(['login']);
          return false;
        }
      }
    } else {
      // Location permission not granted, navigate to settings
      await this.openLocationSettings(true);
      // Return false as the guard should not activate until permission is granted
      return false;
    }
  }

  async checkLocationPermission(): Promise<boolean> {
    if (isPlatform('capacitor')) {
      try {
        await Geolocation.requestPermissions();
        const permissionStatus = await Geolocation.checkPermissions();
        return permissionStatus?.location === 'granted';
      } catch (error) {
        if (error?.message == 'Location services are not enabled') {
          await this.openLocationSettings();
        }
        console.error('Error checking location permission:', error);
        return false;
      }
    } else return true;
  }

  async openLocationSettings(app = false) {
    try {
      console.log('Opening location settings...');
      await NativeSettings.open({
        optionAndroid: app
          ? AndroidSettings.ApplicationDetails
          : AndroidSettings.Location,
        optionIOS: app ? IOSSettings.App : IOSSettings.LocationServices,
      });
    } catch (error) {
      console.error('Error opening location settings:', error);
    }
  }
}
