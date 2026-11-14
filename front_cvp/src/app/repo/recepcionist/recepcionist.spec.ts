import { TestBed } from '@angular/core/testing';
import { Recepcionist } from './recepcionist';

describe('Recepcionist', () => {
  let service: Recepcionist;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Recepcionist);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
