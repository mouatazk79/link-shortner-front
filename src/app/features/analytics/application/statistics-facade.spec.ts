import { TestBed } from '@angular/core/testing';

import { StatisticsFacade } from './statistics-facade';

describe('StatisticsFacade', () => {
  let service: StatisticsFacade;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StatisticsFacade);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
