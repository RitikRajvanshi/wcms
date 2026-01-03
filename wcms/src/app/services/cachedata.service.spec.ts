import { TestBed } from '@angular/core/testing';

import { CachedataService } from './cachedata.service';

describe('CachedataService', () => {
  let service: CachedataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CachedataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
