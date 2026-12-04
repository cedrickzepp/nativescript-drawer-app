import { Injectable } from '@angular/core';

export interface Task {
  id: number;
  title: string;
  description: string;
  done: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasks: Task[] = [
    { id: 1, title: 'Configurar entorno', description: 'Instalar NativeScript y dependencias', done: true },
    { id: 2, title: 'Crear módulo de tareas', description: 'Implementar feature con rutas y servicio', done: false },
    { id: 3, title: 'Integrar al drawer', description: 'Agregar ítem de navegación', done: false },
    { id: 4, title: 'Probar en Android', description: 'Verificar estilos y condicional isAndroid', done: false },
  ];

  getTasks(): Task[] {
    return this.tasks;
  }

  getTaskById(id: number): Task | undefined {
    return this.tasks.find((t) => t.id === id);
  }

  toggleDone(id: number): void {
    const task = this.getTaskById(id);
    if (task) {
      task.done = !task.done;
    }
  }
}