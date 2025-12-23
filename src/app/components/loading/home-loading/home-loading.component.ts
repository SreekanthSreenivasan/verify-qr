import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-home-loading',
    templateUrl: './home-loading.component.html',
    styleUrls: ['./home-loading.component.scss'],
    standalone: false
})
export class HomeLoadingComponent implements OnInit {

  numbers
  constructor() {
    this.numbers = Array(2).fill(0).map((x, i) => i);
  }

  ngOnInit() { }

}
