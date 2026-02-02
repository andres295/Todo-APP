import { Task } from '../entities/Task';

/**
 * Task Repository Interface - Domain Layer
 * Define el contrato para el acceso a datos de tareas
 * Principio de Inversión de Dependencias (SOLID)
 */
export interface ITaskRepository {
    /**
     * Obtiene todas las tareas de un usuario ordenadas por fecha de creación
     */
    findByUserId(userId: string): Promise<Task[]>;

    /**
     * Crea una nueva tarea
     */
    create(userId: string, title: string, description: string): Promise<Task>;

    /**
     * Busca una tarea por su ID
     */
    findById(id: string): Promise<Task | null>;

    /**
     * Actualiza una tarea existente
     */
    update(id: string, title?: string, description?: string, completed?: boolean): Promise<Task | null>;

    /**
     * Elimina una tarea
     */
    delete(id: string): Promise<boolean>;
}
