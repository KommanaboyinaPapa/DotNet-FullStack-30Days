import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveLoginForm } from './reactive-login-form';

describe('ReactiveLoginForm', () => {
  let component: ReactiveLoginForm;
  let fixture: ComponentFixture<ReactiveLoginForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveLoginForm],
    }).compileComponents();

    fixture = TestBed.createComponent(ReactiveLoginForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
