import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListaEnlaces } from './lista-enlaces';

describe('ListaEnlaces', () => {
  let component: ListaEnlaces;
  let fixture: ComponentFixture<ListaEnlaces>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaEnlaces],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaEnlaces);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
