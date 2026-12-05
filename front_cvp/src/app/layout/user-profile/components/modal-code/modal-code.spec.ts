import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalCode } from './modal-code';

describe('ModalCode', () => {
  let component: ModalCode;
  let fixture: ComponentFixture<ModalCode>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalCode],
    }).compileComponents();

    fixture = TestBed.createComponent(ModalCode);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
