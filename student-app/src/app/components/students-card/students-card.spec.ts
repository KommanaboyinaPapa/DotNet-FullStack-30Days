import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StudentsCard } from './students-card';

describe('StudentsCard', () => {
  let component: StudentsCard;
  let fixture: ComponentFixture<StudentsCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentsCard],
    }).compileComponents();

    fixture = TestBed.createComponent(StudentsCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
