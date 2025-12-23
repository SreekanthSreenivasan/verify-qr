import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';


@Component({
    selector: 'app-search-bar',
    templateUrl: './search-bar.component.html',
    styleUrls: ['./search-bar.component.scss'],
    standalone: false
})
export class SearchBarComponent implements OnInit {

  constructor() { }
  @Input() placeholderTitle = ''
  @Input() filterTerm = ''
  @Output() filterChanged = new EventEmitter<any>();
  ngOnInit() { }

  valueChanged() {
    this.filterChanged.emit(this.filterTerm)
  }

  resetValue() {
    this.filterChanged.emit('')
  }
}
