import { IUserRepository } from '../../../domain/repositories/IUserRepository';
import { User } from '../../../domain/entities/User';
import { AppError } from '../../../shared/errors/AppError';

/**
 * Caso de uso: Crear un nuevo usuario
 */
export class CreateUser {
    constructor(private readonly userRepository: IUserRepository) { }

    async execute(email: string): Promise<User> {
        // Validar formato de email
        if (!User.isValidEmail(email)) {
            throw new AppError('Invalid email format', 400);
        }

        // Verificar si ya existe para evitar duplicados
        const existingUser = await this.userRepository.findByEmail(email);
        if (existingUser) {
            throw new AppError('User already exists', 409);
        }

        return this.userRepository.create(email);
    }
}
