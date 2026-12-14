import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-boton-enlace',
  standalone: true,
  imports: [],
  templateUrl: './boton-enlace.html',
})
export class BotonEnlace {
  titulo = input<string>('');
  url = input<string>('');
  icono = input<string>('');
  descargar = input<boolean>(false); // <-- NUEVO

  clicks = signal(0);

  registrarClic() {
    this.clicks.update((c) => c + 1);
  }
}
