import { TestBed } from '@angular/core/testing';
import { TitlePage } from './title-page';

describe('TitlePage', () => {
  let service: TitlePage;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TitlePage);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
