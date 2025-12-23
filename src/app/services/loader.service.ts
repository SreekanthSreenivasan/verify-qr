import {
  Injectable,
  ApplicationRef,
  ComponentRef,
  createComponent
} from '@angular/core';
import { Router } from '@angular/router';
import { Observable, finalize } from 'rxjs';

import { HomeLoadingComponent } from '../components/loading/home-loading/home-loading.component';
import { ProfileLoadingComponent } from '../components/loading/profile-loading/profile-loading.component';
import { VehicleProfileLoadingComponent } from '../components/loading/vehicle-profile-loading/vehicle-profile-loading.component';
import { MarineCraftDetailsLoadingComponent } from '../components/loading/marine-craft-details-loading/marine-craft-details-loading.component';
import { ListLoadingComponent } from '../components/loading/list-loading/list-loading.component';

@Injectable({ providedIn: 'root' })
export class LoaderService {
  private loaderRef: ComponentRef<any> | null = null;         // Global API loader
  private customLoaderRef: ComponentRef<any> | null = null;   // Manual/special loader
  private activeRequests = 0;
  private debounceTimer: any;

  private loaderComponentMap: { [key: string]: any } = {
    '/login': HomeLoadingComponent,
    '/sign-in': HomeLoadingComponent,
    '/kuwaiti-search': ProfileLoadingComponent,
    '/home': ProfileLoadingComponent,
    '/gccperson-search': VehicleProfileLoadingComponent,
    '/passport-search': ListLoadingComponent,
    '/by-name-search': ListLoadingComponent,
    '/kuwait-vehicle-search': ListLoadingComponent,
    '/search-gcc-vehicles': VehicleProfileLoadingComponent,
    '/gcc-vehicle-list': VehicleProfileLoadingComponent,
    '/marine-craft': MarineCraftDetailsLoadingComponent,
    '/marine-craft-details': ProfileLoadingComponent,
    '/violation-inquiry': ListLoadingComponent,
    '/direct-violation': ListLoadingComponent,
    '/indirect-violation': ListLoadingComponent,
    '/automated-scanner': VehicleProfileLoadingComponent,
    '/craft-list': ListLoadingComponent,
    '/kuwaiti-list': VehicleProfileLoadingComponent,
    '/get-violator-vehicle': VehicleProfileLoadingComponent
  };

  constructor(
    private appRef: ApplicationRef,
    private router: Router
  ) { }

  // Getter to check if any loader is open
  public get isLoaderOpen(): boolean {
    return !this.customLoaderRef;
  }

  public showHttploader(): void {
    this.activeRequests++;
    clearTimeout(this.debounceTimer);
    if (!this.loaderRef) {
      const path = this.router.url.split('?')[0];
      const loaderComponent = this.getLoaderComponentForRoute(path);
      if (loaderComponent) {
        requestAnimationFrame(() => this.show(loaderComponent));
      }
    }
  }

  public hideHttploader(): void {
    if (this.activeRequests > 0) {
      this.activeRequests--;
    }

    if (this.activeRequests === 0 && this.loaderRef) {
      this.debounceTimer = setTimeout(() => {
        if (this.activeRequests === 0 && this.loaderRef) {
          this.appRef.detachView(this.loaderRef.hostView);
          this.loaderRef.destroy();
          this.loaderRef = null;
        }
      }, 300);
    }
  }

  public wrapWithLoader<T>(obs$: Observable<T>): Observable<T> {
    this.showHttploader();
    return obs$.pipe(finalize(() => this.hideHttploader()));
  }

  private getLoaderComponentForRoute(route: string): any {
    return (
      Object.entries(this.loaderComponentMap).find(([key]) =>
        route.startsWith(key)
      )?.[1] || null
    );
  }

  private show(component: any) {
    if (this.loaderRef) return;

    this.loaderRef = createComponent(component, {
      environmentInjector: this.appRef.injector,
    });
    this.appRef.attachView(this.loaderRef.hostView);

    const domElem = (this.loaderRef.hostView as any).rootNodes[0] as HTMLElement;
    domElem.classList.add('custom-skeleton-loader');
    document.body.appendChild(domElem);
  }

  // Manual loader for special cases
  public showCustomLoader(component: any) {
    if (this.customLoaderRef) return;

    requestAnimationFrame(() => {
      this.customLoaderRef = createComponent(component, {
        environmentInjector: this.appRef.injector,
      });
      this.appRef.attachView(this.customLoaderRef.hostView);

      const domElem = (this.customLoaderRef.hostView as any).rootNodes[0] as HTMLElement;
      domElem.classList.add('custom-skeleton-loader');
      document.body.appendChild(domElem);
    });
  }

  public hideCustomLoader() {
    if (this.customLoaderRef) {
      this.debounceTimer = setTimeout(() => {
        this.appRef.detachView(this.customLoaderRef.hostView);
        this.customLoaderRef.destroy();
        this.customLoaderRef = null;
      }, 500);
    }
  }

  public wrapWithCustomLoader<T>(obs$: Observable<T>, component: any): Observable<T> {
    this.showCustomLoader(component);
    return obs$.pipe(finalize(() => this.hideCustomLoader()));
  }
}
