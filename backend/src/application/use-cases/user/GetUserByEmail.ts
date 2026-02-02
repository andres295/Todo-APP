import { IUserRepository } from '../../../domain/repositories/IUserRepository';
import { User } from '../../../domain/entities/User';

/**
 * Caso de uso: Obtener usuario por email
 */
export class GetUserByEmail {
    constructor(private readonly userRepository: IUserRepository) { }

    async execute(email: string): Promise<User | null> {
        return this.userRepository.findByEmail(email);
    }
}
