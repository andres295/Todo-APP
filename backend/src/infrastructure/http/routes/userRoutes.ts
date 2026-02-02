import { Router } from 'express';
import { UserController } from '../controllers/UserController';
import { validateDto } from '../middlewares/validator';
import { CreateUserDto } from '../../../application/dtos/CreateUserDto';

const router = Router();
const userController = new UserController();

/**
 * POST /api/users
 * Crear o validar usuario por email
 */
router.post('/', validateDto(CreateUserDto), userController.createOrValidate);

export default router;
