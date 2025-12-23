import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReportAccidentService {

  accidentImages_Subject: BehaviorSubject<any> = new BehaviorSubject(null)

  constructor() { }
}
