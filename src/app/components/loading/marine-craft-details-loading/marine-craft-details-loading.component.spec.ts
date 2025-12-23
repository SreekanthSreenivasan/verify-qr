import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { MarineCraftDetailsLoadingComponent } from './marine-craft-details-loading.component';

describe('MarineCraftDetailsLoadingComponent', () => {
  let component: MarineCraftDetailsLoadingComponent;
  let fixture: ComponentFixture<MarineCraftDetailsLoadingComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ MarineCraftDetailsLoadingComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(MarineCraftDetailsLoadingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
