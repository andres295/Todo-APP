import { ITaskRepository } from '../../../domain/repositories/ITaskRepository';
import { Task } from '../../../domain/entities/Task';

/**
 * Caso de uso: Obtener tareas por usuario
 * Principio de Responsabilidad Única (SOLID)
 */
export class GetTasksByUser {
    constructor(private readonly taskRepository: ITaskRepository) { }

    async execute(userId: string): Promise<Task[]> {
        // Obtener tareas ordenadas por fecha de creación (más recientes primero)
        const tasks = await this.taskRepository.findByUserId(userId);

        return tasks;
    }
}
