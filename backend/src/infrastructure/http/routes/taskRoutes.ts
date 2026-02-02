import { Router } from 'express';
import { TaskController } from '../controllers/TaskController';
import { validateDto } from '../middlewares/validator';
import { CreateTaskDto, UpdateTaskDto } from '../../../application/dtos/TaskDto';

const router = Router();
const taskController = new TaskController();

/**
 * GET /api/tasks?userId={userId}
 * Obtener todas las tareas de un usuario
 */
router.get('/', taskController.getTasks);

/**
 * POST /api/tasks
 * Crear nueva tarea
 */
router.post('/', validateDto(CreateTaskDto), taskController.create);

/**
 * PUT /api/tasks/:id
 * Actualizar tarea existente
 */
router.put('/:id', validateDto(UpdateTaskDto), taskController.update);

/**
 * DELETE /api/tasks/:id
 * Eliminar tarea
 */
router.delete('/:id', taskController.remove);

export default router;
