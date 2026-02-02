import { Request, Response, NextFunction } from 'express';
import { CreateTask } from '../../../application/use-cases/task/CreateTask';
import { GetTasksByUser } from '../../../application/use-cases/task/GetTasksByUser';
import { UpdateTask } from '../../../application/use-cases/task/UpdateTask';
import { DeleteTask } from '../../../application/use-cases/task/DeleteTask';
import { FirebaseTaskRepository } from '../../database/firebase/repositories/FirebaseTaskRepository';

/**
 * Controlador de tareas
 * Maneja las peticiones HTTP relacionadas con tareas
 */
export class TaskController {
    private readonly createTask: CreateTask;
    private readonly getTasksByUser: GetTasksByUser;
    private readonly updateTask: UpdateTask;
    private readonly deleteTask: DeleteTask;

    constructor() {
        // Inyección de dependencias (Cambiado de Mongo a Firebase)
        const taskRepository = new FirebaseTaskRepository();
        this.createTask = new CreateTask(taskRepository);
        this.getTasksByUser = new GetTasksByUser(taskRepository);
        this.updateTask = new UpdateTask(taskRepository);
        this.deleteTask = new DeleteTask(taskRepository);
    }

    public getTasks = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { userId } = req.query;

            if (!userId || typeof userId !== 'string') {
                res.status(400).json({ status: 'error', message: 'userId is required' });
                return;
            }

            const tasks = await this.getTasksByUser.execute(userId);

            res.status(200).json({
                tasks: tasks.map((task) => ({
                    id: task.id,
                    userId: task.userId,
                    title: task.title,
                    description: task.description,
                    completed: task.completed,
                    createdAt: task.createdAt,
                    updatedAt: task.updatedAt
                }))
            });
        } catch (error) {
            next(error);
        }
    };

    public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { userId, title, description } = req.body;
            const task = await this.createTask.execute(userId, title, description);

            res.status(201).json({
                task: {
                    id: task.id,
                    userId: task.userId,
                    title: task.title,
                    description: task.description,
                    completed: task.completed,
                    createdAt: task.createdAt,
                    updatedAt: task.updatedAt
                }
            });
        } catch (error) {
            next(error);
        }
    };

    public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { id } = req.params;
            const { title, description, completed } = req.body;

            const task = await this.updateTask.execute(id, title, description, completed);

            res.status(200).json({
                task: {
                    id: task.id,
                    userId: task.userId,
                    title: task.title,
                    description: task.description,
                    completed: task.completed,
                    createdAt: task.createdAt,
                    updatedAt: task.updatedAt
                }
            });
        } catch (error) {
            next(error);
        }
    };

    public remove = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { id } = req.params;
            await this.deleteTask.execute(id);

            res.status(200).json({
                message: 'Task deleted successfully',
                deletedId: id
            });
        } catch (error) {
            next(error);
        }
    };
}
