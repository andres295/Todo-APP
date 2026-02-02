import { ITaskRepository } from '../../../domain/repositories/ITaskRepository';
import { Task } from '../../../domain/entities/Task';
import { AppError } from '../../../shared/errors/AppError';

/**
 * Caso de uso: Crear tarea
 * Principio de Responsabilidad Única (SOLID)
 */
export class CreateTask {
    constructor(private readonly taskRepository: ITaskRepository) { }

    async execute(userId: string, title: string, description: string): Promise<Task> {
        // Validaciones de negocio
        if (!userId || userId.trim() === '') {
            throw new AppError('El ID de usuario es requerido', 400);
        }

        if (!title || title.trim().length < 3) {
            throw new AppError('El título debe tener al menos 3 caracteres', 400);
        }

        if (!description || description.trim() === '') {
            throw new AppError('La descripción es requerida', 400);
        }

        // Crear tarea
        const task = await this.taskRepository.create(userId, title.trim(), description.trim());

        return task;
    }
}
