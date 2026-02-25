import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CursoService } from '../../services/curso.service';

@Component({
  selector: 'app-lista-cursos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-cursos.component.html'
})
export class ListaCursosComponent {

  constructor(public cursoService: CursoService) {}

  cambiarEstado(id: number) {
    this.cursoService.cambiarEstado(id);
  }

  eliminarCurso(id: number) {
    this.cursoService.eliminarCurso(id);
  }

  obtenerCursos() {
    return this.cursoService.obtenerCursos();
  }
}