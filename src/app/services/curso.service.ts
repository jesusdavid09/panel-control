import { Injectable } from '@angular/core';
import { Curso } from '../models/curso.model';

@Injectable({
  providedIn: 'root'
})
export class CursoService {

  private cursos: Curso[] = [];
  private contadorId = 1;

  constructor() {}

  obtenerCursos(): Curso[] {
    return this.cursos;
  }

  agregarCurso(curso: Omit<Curso, 'id'>) {
    const nuevoCurso: Curso = {
      id: this.contadorId++,
      ...curso
    };
    this.cursos.push(nuevoCurso);
  }

  cambiarEstado(id: number) {
    const curso = this.cursos.find(c => c.id === id);
    if (curso) {
      curso.estado = curso.estado === 'Activo' ? 'Inactivo' : 'Activo';
    }
  }

  eliminarCurso(id: number) {
    this.cursos = this.cursos.filter(c => c.id !== id);
  }
}