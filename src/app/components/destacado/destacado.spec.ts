import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Destacado } from './destacado';

describe('Destacado', () => {
  let component: Destacado;
  let fixture: ComponentFixture<Destacado>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Destacado],
    }).compileComponents();

    fixture = TestBed.createComponent(Destacado);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
