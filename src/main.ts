import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';

// import { defineCustomElements } from '@ionic/pwa-elements/loader';
// defineCustomElements(window);
console.log('ENV:', environment.production, environment.envTag);
if (environment.production) {
  enableProdMode();
}

platformBrowserDynamic()
  .bootstrapModule(AppModule)
  .then(async () => {

  })
  .catch((err) => console.error(err));
