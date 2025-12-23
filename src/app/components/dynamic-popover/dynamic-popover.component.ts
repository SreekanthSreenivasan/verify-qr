import { Component, OnInit } from '@angular/core';
import { NavParams, PopoverController } from '@ionic/angular';

@Component({
    selector: 'app-dynamic-popover',
    templateUrl: './dynamic-popover.component.html',
    styleUrls: ['./dynamic-popover.component.scss'],
    standalone: false
})
export class DynamicPopoverComponent  implements OnInit {
  useCase:any;
  constructor(private popoverCtrl : PopoverController,private navParams: NavParams) { }

  ngOnInit() {
    this.useCase = this.navParams.get('data');
    console.log('useCase',this.useCase);
    
  }

  async confirm() {
    await this.popoverCtrl.dismiss({ confirmed: true });
  }

  async closePopup() {
    await this.popoverCtrl.dismiss({ confirmed: false });
  }
  
}
