import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GetLast24hrViolationsPage } from './get-last24hr-violations.page';

describe('GetLast24hrViolationsPage', () => {
  let component: GetLast24hrViolationsPage;
  let fixture: ComponentFixture<GetLast24hrViolationsPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(GetLast24hrViolationsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
