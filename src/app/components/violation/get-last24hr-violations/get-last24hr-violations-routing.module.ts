import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { GetLast24hrViolationsPage } from './get-last24hr-violations.page';

const routes: Routes = [
  {
    path: '',
    component: GetLast24hrViolationsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GetLast24hrViolationsPageRoutingModule {}
