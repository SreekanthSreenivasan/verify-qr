import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { from, Observable } from 'rxjs';
import * as CryptoJS from 'crypto-js';

export const APP_TOKEN = 'app_token';
const ENCRYPTION_KEY = 'cfd152t2K321aP430cX9be5Wcqzi5936urv0';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  constructor() { }

  setStorage(key: string, value: any) {
    Preferences.set({ key: key, value: value });
  }

  getStorage(key: string): any {
    // Preferences.migrate();
    return Preferences.get({ key: key });
  }

  removeStorage(key: string) {
    Preferences.remove({ key: key });
  }

  clearStorage() {
    Preferences.clear();
  }

  getToken(): Observable<any> {
    return from(this.getStorage(APP_TOKEN));
  }

  async setStorageEncrypted(key: string, value: any) {
    const encryptedValue = CryptoJS.AES.encrypt(value, ENCRYPTION_KEY).toString();
    Preferences.set({ key, value: encryptedValue });
  }

  // Get encrypted value from storage
  async getStorageEncrypted(key: string): Promise<any> {
    try {
      const result: any = await Preferences.get({ key });
      if (result.value) {
        const bytes = CryptoJS.AES.decrypt(result.value, ENCRYPTION_KEY);
        const decryptedValue = bytes.toString(CryptoJS.enc.Utf8);
        return decryptedValue;
      }
      return null;
    }
    catch (e) {
      console.log("getStorageEncrypted", e)
      this.removeStorage(key)
      return null
    }
  }
}