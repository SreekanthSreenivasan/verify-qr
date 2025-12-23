import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AccidentService {

  constructor(private router: Router) { }

  async CarCrash() {
    this.router.navigate(['/get-accident-vehicle']);
  }
  
}
