import { Component, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { PersonService } from 'src/app/services/person.service';
import { SharedService } from 'src/app/services/shared-service.service';


@Component({
  selector: 'app-person-info-card',
  templateUrl: './person-info-card.component.html',
  styleUrls: ['./person-info-card.component.scss'],
  standalone: false
})
export class PersonInfoCardComponent implements OnInit {
  @Input() personName
  @Input() personImg
  @Input() personNumber
  @Input() vOwner
  @Input() customClass: string = '';
  constructor(private sharedService: SharedService, private personService: PersonService, private router: Router) { }

  ngOnInit() { }
  showImg(personImage) {
    if (personImage != '') {
      this.sharedService.showImage(personImage)
    }
  }



}
