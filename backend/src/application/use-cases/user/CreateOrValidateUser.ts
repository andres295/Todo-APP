import { IUserRepository } from '../../../domain/repositories/IUserRepository';
import { User } from '../../../domain/entities/User';
import { AppError } from '../../../shared/errors/AppError';

/**
 * Caso de uso: Crear o validar usuario
 * Principio de Responsabilidad Única (SOLID)
 */
export class CreateOrValidateUser {
    constructor(private readonly userRepository: IUserRepository) { }

    async execute(email: string): Promise<{ exists: boolean; user: User }> {
        // Validar formato de email
        if (!User.isValidEmail(email)) {
            throw new AppError('El formato del email no es válido', 400);
        }

        // Buscar usuario existente
        const existingUser = await this.userRepository.findByEmail(email);

        if (existingUser) {
            return {
                exists: true,
                user: existingUser
            };
        }

        // Crear nuevo usuario
        const newUser = await this.userRepository.create(email);

        return {
            exists: false,
            user: newUser
        };
    }
}
