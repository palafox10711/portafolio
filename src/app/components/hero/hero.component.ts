import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  capas = [
    { nombre: 'API', rol: 'Controladores · endpoints' },
    { nombre: 'Aplicación', rol: 'Casos de uso · lógica' },
    { nombre: 'Dominio', rol: 'Entidades · reglas' },
    { nombre: 'Datos', rol: 'SQL Server · consultas' },
  ];
}
