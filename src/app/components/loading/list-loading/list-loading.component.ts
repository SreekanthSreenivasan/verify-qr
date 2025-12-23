import { NumberSymbol } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-list-loading',
    templateUrl: './list-loading.component.html',
    styleUrls: ['./list-loading.component.scss'],
    standalone: false
})
export class ListLoadingComponent implements OnInit {

  listCards
  constructor() {
    this.listCards = Array(2).fill(0).map((x, i) => i);
  }

  ngOnInit() { }

}
