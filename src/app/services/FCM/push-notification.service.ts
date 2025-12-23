import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { ActionPerformed, PushNotifications, PushNotificationSchema, Token } from '@capacitor/push-notifications';
import { StorageService } from '../storage/storage.service';
import { Badge } from '@capawesome/capacitor-badge';
import { Router } from '@angular/router';
import { JwtService } from '../jwt.service';
import { LoginService } from '../login.service';
import { environment } from 'src/environments/environment';

export const FCM_TOKEN = 'push_notification_token';
// export const BADGE_COUNT = 'badge_count';

@Injectable({
  providedIn: 'root'
})
export class FcmService {
  page = 1;
  totalPages: number = 1;
  private userid: any;

  constructor(
    private storage: StorageService,
    private router: Router,
    private jwtService: JwtService,
    private loginService: LoginService,
  ) { }

  async initPush() {
    if (Capacitor.getPlatform() !== 'web') {
      await this.registerPush();
    }
  }

  private async registerPush() {
    try {
      await this.addListeners();
      let permStatus = await PushNotifications.checkPermissions();

      if (permStatus.receive === 'prompt') {
        permStatus = await PushNotifications.requestPermissions();
      }

      if (permStatus.receive !== 'granted') {
        throw new Error('User denied permissions!');
      }

      await PushNotifications.register();
    } catch (e) {
      console.log(e);
    }
  }

  addListeners() {
    PushNotifications.addListener(
      'registration',
      async (token: Token) => {
        const fcm_token = (token?.value);
        const saved_token = JSON.parse((await this.storage.getStorageEncrypted(FCM_TOKEN)));
        // if the no saved token or the the saved token != saved Token 
        // update the storage 
        if (saved_token == null || fcm_token != saved_token) {
          console.log("update token")
          this.storage.setStorageEncrypted(FCM_TOKEN, JSON.stringify(fcm_token));
        }
      }
    );

    PushNotifications.addListener('registrationError', (error: any) => {
      console.log('Error: ' + JSON.stringify(error));
    });

    PushNotifications.addListener(
      'pushNotificationReceived',
      async (notification: PushNotificationSchema) => {
        try {
          await this.getNotifications();
        } catch (error) {
          console.error("Error handling push notification received:", error);
        }
      }
    );

    PushNotifications.addListener(
      'pushNotificationActionPerformed',
      async (notification: ActionPerformed) => {
        console.log(notification);
        const data = notification.notification.data;
        await this.getNotifications();
        this.router.navigate(['/notifications']);
        await this.getNotifications();
      }
    );
  }

  async clearBadgeCount() {
    try {
      const form = {
        "UserName": this.userid,
        "AppName": "RASED",
      }
      const response = await this.jwtService.callRegisterNotification(environment.clearBadge, form).toPromise();
      if (response.status === 200) {
        await Badge.set({ count: 0 });
      }
    } catch (error) {
    }
  }

  async removeFcmToken() {
    try {
      const saved_token = JSON.parse((await this.storage.getStorageEncrypted(FCM_TOKEN)));
      this.storage.removeStorage(saved_token);
    } catch (e) {
      console.log(e);
      throw (e);
    }
  }

  async clearDeliveredNotifications() {
    try {
      await PushNotifications.removeAllDeliveredNotifications();
    } catch (e) {
      console.log('Error clearing delivered notifications:', e);
    }
  }

  // Save notifications to local storage
  async saveNotifications(notifications: any[]): Promise<void> {
    const jsonString = JSON.stringify(notifications);
    await this.storage.setStorage('notifications', jsonString);
  }

  // Retrieve notifications from local storage
  async retrieveNotifications(): Promise<any[]> {
    const data = await this.storage.getStorage('notifications');
    return JSON.parse(data?.value) || [];
  }

  async getNotifications(): Promise<any[]> {
    try {
      let allNotifications = [];
      this.page = 1;
      this.userid = this.loginService.isloggedin()?.userId;
      if (!this.userid) {
        throw new Error('User is not logged in');
      }
      const url = `${environment.userNotification}?page=${this.page}&username=${this.userid}`;
      const response = await this.jwtService.getNotifications(url).toPromise();

      if (response.status === 200) {
        this.totalPages = response?.data?.totalPages;
        allNotifications = response?.data?.data || [];
      }
      await this.saveNotifications(allNotifications);

      return allNotifications;
    } catch (error) {
      console.error('Error fetching notifications', error);
      return []; // Return an empty array in case of an error
    }
  }
}
