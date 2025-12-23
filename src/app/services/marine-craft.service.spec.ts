import { TestBed } from '@angular/core/testing';

import { MarineCraftService } from './marine-craft.service';

describe('MarineCraftService', () => {
  let service: MarineCraftService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MarineCraftService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
