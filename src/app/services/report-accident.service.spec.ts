import { TestBed } from '@angular/core/testing';

import { ReportAccidentService } from './report-accident.service';

describe('ReportAccidentService', () => {
  let service: ReportAccidentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReportAccidentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
