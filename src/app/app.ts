import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegistroCursoComponent } from './components/registro-curso/registro-curso.component';
import { ListaCursosComponent } from './components/lista-cursos/lista-cursos.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RegistroCursoComponent, ListaCursosComponent],
  templateUrl: './app.component.html'
})
export class App {}