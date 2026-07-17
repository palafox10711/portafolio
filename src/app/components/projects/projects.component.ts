import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { PROYECTOS, Proyecto } from '../../data/proyectos';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  proyectos: Proyecto[] = PROYECTOS;
}
