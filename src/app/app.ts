import { Component } from '@angular/core';
import { Perfil } from './components/perfil/perfil';
import { Destacado } from './components/destacado/destacado';
import { ListaEnlaces } from './components/lista-enlaces/lista-enlaces';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Perfil, Destacado, ListaEnlaces],
  templateUrl: './app.html', // o app.component.html
})
export class App {}
