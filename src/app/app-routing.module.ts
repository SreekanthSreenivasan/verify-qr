import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'qr-code',
    pathMatch: 'full',
  },

  {
    path: 'qr-code',
    loadChildren: () =>
      import('./pages/documents/qr-code/qr-code.module').then(
        (m) => m.QrCodePageModule
      ),
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
