import { TestBed } from '@angular/core/testing';

import { CricketrsServiceService } from './cricketrs-service.service';

describe('CricketrsServiceService', () => {
  let service: CricketrsServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CricketrsServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
