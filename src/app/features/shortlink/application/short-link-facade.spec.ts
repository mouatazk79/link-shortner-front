import { TestBed } from '@angular/core/testing';

import { ShortLinkFacade } from './short-link-facade';

describe('ShortLinkFacade', () => {
  let service: ShortLinkFacade;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ShortLinkFacade);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
