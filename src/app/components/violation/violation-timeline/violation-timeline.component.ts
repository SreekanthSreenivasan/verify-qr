import { Component, Input, OnInit } from '@angular/core';

@Component({
    selector: 'app-violation-timeline',
    templateUrl: './violation-timeline.component.html',
    styleUrls: ['./violation-timeline.component.scss'],
    standalone: false
})
export class ViolationTimelineComponent  implements OnInit {

  @Input() createPhase =false
  @Input() resultPhase =false
  @Input() confirmPhase =false
  constructor() { }

  ngOnInit() {}

}
