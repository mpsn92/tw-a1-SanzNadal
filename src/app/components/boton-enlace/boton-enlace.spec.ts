import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BotonEnlace } from './boton-enlace';

describe('BotonEnlace', () => {
  let component: BotonEnlace;
  let fixture: ComponentFixture<BotonEnlace>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotonEnlace],
    }).compileComponents();

    fixture = TestBed.createComponent(BotonEnlace);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
