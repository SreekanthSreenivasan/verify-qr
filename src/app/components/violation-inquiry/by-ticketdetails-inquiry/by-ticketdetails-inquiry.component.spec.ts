import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ByTicketdetailsInquiryComponent } from './by-ticketdetails-inquiry.component';

describe('ByTicketdetailsInquiryComponent', () => {
  let component: ByTicketdetailsInquiryComponent;
  let fixture: ComponentFixture<ByTicketdetailsInquiryComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ByTicketdetailsInquiryComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ByTicketdetailsInquiryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
