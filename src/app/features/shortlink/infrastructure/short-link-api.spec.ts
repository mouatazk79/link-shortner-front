import { TestBed } from '@angular/core/testing';

import { ShortLinkApi } from './short-link-api';

describe('ShortLinkApi', () => {
  let service: ShortLinkApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ShortLinkApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
