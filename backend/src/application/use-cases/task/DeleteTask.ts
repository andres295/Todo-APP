import { ITaskRepository } from '../../../domain/repositories/ITaskRepository';
import { AppError } from '../../../shared/errors/AppError';

/**
 * Caso de uso: Eliminar tarea
 * Principio de Responsabilidad Única (SOLID)
 */
export class DeleteTask {
    constructor(private readonly taskRepository: ITaskRepository) { }

    async execute(id: string): Promise<void> {
        const deleted = await this.taskRepository.delete(id);

        if (!deleted) {
            throw new AppError('Tarea no encontrada', 404);
        }
    }
}
