import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { KuwaitiVehicleListComponentComponent } from './kuwaiti-vehicle-list-component.component';

describe('KuwaitiVehicleListComponentComponent', () => {
  let component: KuwaitiVehicleListComponentComponent;
  let fixture: ComponentFixture<KuwaitiVehicleListComponentComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ KuwaitiVehicleListComponentComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(KuwaitiVehicleListComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
