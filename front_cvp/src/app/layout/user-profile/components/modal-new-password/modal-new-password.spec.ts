import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalNewPassword } from './modal-new-password';

describe('ModalNewPassword', () => {
  let component: ModalNewPassword;
  let fixture: ComponentFixture<ModalNewPassword>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalNewPassword],
    }).compileComponents();

    fixture = TestBed.createComponent(ModalNewPassword);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
