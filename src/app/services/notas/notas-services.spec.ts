import { TestBed } from '@angular/core/testing';

import { NotasServices } from './notas-services';

describe('NotasServices', () => {
  let service: NotasServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NotasServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
