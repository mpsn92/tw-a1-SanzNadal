import { Component } from '@angular/core';
import { BotonEnlace } from '../boton-enlace/boton-enlace';

@Component({
  selector: 'app-lista-enlaces',
  standalone: true,
  imports: [BotonEnlace],
  templateUrl: './lista-enlaces.html',
})
export class ListaEnlaces {
  enlaces = [
    {
      id: 1,
      titulo: 'Mi Portfolio Web',
      url: 'https://www.linkedin.com/in/mari-paz-sanz-nadal-83a81219b?originalSubdomain=es',
      icono: '💼',
    },
    { id: 2, titulo: 'Mi Canal de YouTube', url: 'https://www.youtube.com/@mpsn1992', icono: '🎥' },
    { id: 3, titulo: 'Último Artículo del Blog', url: 'https://blog.com', icono: '✍️' },
    {
      id: 4,
      titulo: 'Descargar mi CV',
      url: 'tw-a1-SanzNadal/public/Curriculum Vitae - Prácticas DAW.pdf',
      icono: '📄',
    },
    { id: 5, titulo: 'Sígueme en Twitter / X', url: 'https://x.com', icono: '🐦' },
    { id: 6, titulo: 'Mi perfil de GitHub', url: 'https://github.com/mpsn92', icono: '💻' },
  ];
}
