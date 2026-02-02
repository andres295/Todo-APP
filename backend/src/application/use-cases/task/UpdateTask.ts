import { ITaskRepository } from '../../../domain/repositories/ITaskRepository';
import { Task } from '../../../domain/entities/Task';
import { AppError } from '../../../shared/errors/AppError';

/**
 * Caso de uso: Actualizar tarea
 * Principio de Responsabilidad Única (SOLID)
 */
export class UpdateTask {
    constructor(private readonly taskRepository: ITaskRepository) { }

    async execute(
        id: string,
        title?: string,
        description?: string,
        completed?: boolean
    ): Promise<Task> {
        // Validar que al menos un campo se esté actualizando
        if (title === undefined && description === undefined && completed === undefined) {
            throw new AppError('Debe proporcionar al menos un campo para actualizar', 400);
        }

        // Validar título si se proporciona
        if (title !== undefined && title.trim().length < 3) {
            throw new AppError('El título debe tener al menos 3 caracteres', 400);
        }

        // Actualizar tarea
        const updatedTask = await this.taskRepository.update(
            id,
            title?.trim(),
            description?.trim(),
            completed
        );

        if (!updatedTask) {
            throw new AppError('Tarea no encontrada', 404);
        }

        return updatedTask;
    }
}
