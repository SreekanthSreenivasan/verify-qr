import { Component, Input, OnInit } from '@angular/core';

@Component({
    selector: 'app-error-alert',
    templateUrl: './error-alert.component.html',
    styleUrls: ['./error-alert.component.scss'],
    standalone: false
})
export class ErrorAlertComponent implements OnInit {

  constructor() { }

  ngOnInit() {}

  @Input() error_message
  

}
