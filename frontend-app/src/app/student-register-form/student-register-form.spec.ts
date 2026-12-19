import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StudentRegisterForm } from './student-register-form';

describe('StudentRegisterForm', () => {
  let component: StudentRegisterForm;
  let fixture: ComponentFixture<StudentRegisterForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentRegisterForm],
    }).compileComponents();

    fixture = TestBed.createComponent(StudentRegisterForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
