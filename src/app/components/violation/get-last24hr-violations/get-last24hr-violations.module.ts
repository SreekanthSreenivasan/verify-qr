import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { GetLast24hrViolationsPageRoutingModule } from './get-last24hr-violations-routing.module';

import { GetLast24hrViolationsPage } from './get-last24hr-violations.page';
import { SharedModule } from 'src/app/shared/shared.module';
import { PinchZoomComponent } from '@meddv/ngx-pinch-zoom';
import { register } from 'swiper/element/bundle';

register();
@NgModule({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    GetLast24hrViolationsPageRoutingModule,
    SharedModule,
    PinchZoomComponent
  ],
  declarations: [GetLast24hrViolationsPage]
})
export class GetLast24hrViolationsPageModule {}
