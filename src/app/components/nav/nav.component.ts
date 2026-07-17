import { Component } from '@angular/core';

@Component({
  selector: 'app-nav',
  standalone: true,
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss',
})
export class NavComponent {
  enlaces = [
    { etiqueta: 'sobre-mí', ancla: '#sobre-mi' },
    { etiqueta: 'stack', ancla: '#stack' },
    { etiqueta: 'proyectos', ancla: '#proyectos' },
    { etiqueta: 'contacto', ancla: '#contacto' },
  ];
}
