import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CursoService } from '../../services/curso.service';

@Component({
  selector: 'app-registro-curso',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registro-curso.component.html'
})
export class RegistroCursoComponent {

  nombre = '';
  duracion!: number;
  nivel: 'Básico' | 'Intermedio' | 'Avanzado' = 'Básico';

  constructor(private cursoService: CursoService) {}

  agregarCurso() {
    if (!this.nombre || !this.duracion) return;

    this.cursoService.agregarCurso({
      nombre: this.nombre,
      duracion: this.duracion,
      nivel: this.nivel,
      estado: 'Activo'
    });

    this.nombre = '';
    this.duracion = 0;
    this.nivel = 'Básico';
  }
}