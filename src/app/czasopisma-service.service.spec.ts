import { TestBed } from '@angular/core/testing';

import { CzasopismaServiceService } from './czasopisma-service.service';

describe('CzasopismaServiceService', () => {
  let service: CzasopismaServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CzasopismaServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
