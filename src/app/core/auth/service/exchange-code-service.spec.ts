import { TestBed } from '@angular/core/testing';

import { ExchangeCodeService } from './exchange-code-service';

describe('ExchangeCodeService', () => {
  let service: ExchangeCodeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExchangeCodeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
