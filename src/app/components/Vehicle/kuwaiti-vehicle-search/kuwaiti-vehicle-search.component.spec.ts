import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { KuwaitiVehicleSearchComponent } from './kuwaiti-vehicle-search.component';

describe('KuwaitiVehicleSearchComponent', () => {
  let component: KuwaitiVehicleSearchComponent;
  let fixture: ComponentFixture<KuwaitiVehicleSearchComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ KuwaitiVehicleSearchComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(KuwaitiVehicleSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
