import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';

interface Skill { nombre: string; nivel: 3 | 2 | 1; }
interface Grupo { titulo: string; skills: Skill[]; }

@Component({
  selector: 'app-stack',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './stack.component.html',
  styleUrl: './stack.component.scss',
})
export class StackComponent {
  // nivel 3 = sólido · 2 = en práctica · 1 = básico
  grupos: Grupo[] = [
    {
      titulo: 'Backend',
      skills: [
        { nombre: 'C#', nivel: 3 },
        { nombre: 'ASP.NET Core', nivel: 2 },
        { nombre: 'Node.js', nivel: 1 },
        { nombre: 'Python', nivel: 1 },
      ],
    },
    {
      titulo: 'Datos',
      skills: [
        { nombre: 'SQL Server', nivel: 2 },
        { nombre: 'PostgreSQL', nivel: 1 },
        { nombre: 'MySQL', nivel: 1 },
      ],
    },
    {
      titulo: 'Frontend',
      skills: [
        { nombre: 'TypeScript', nivel: 2 },
        { nombre: 'Angular', nivel: 1 },
        { nombre: 'JavaScript', nivel: 1 },
        { nombre: 'HTML / CSS', nivel: 1 },
        { nombre: 'React', nivel: 1 },
      ],
    },
    {
      titulo: 'Fundamentos',
      skills: [
        { nombre: 'POO', nivel: 3 },
        { nombre: 'Estructuras de datos', nivel: 2 },
        { nombre: 'Git / GitHub', nivel: 2 },
        { nombre: 'Arquitectura en capas', nivel: 2 },
      ],
    },
  ];

  etiqueta(nivel: number): string {
    return nivel === 3 ? 'sólido' : nivel === 2 ? 'en práctica' : 'básico';
  }
}
