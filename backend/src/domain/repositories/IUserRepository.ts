import { User } from '../entities/User';

/**
 * User Repository Interface - Domain Layer
 * Define el contrato para el acceso a datos de usuarios
 * Principio de Inversión de Dependencias (SOLID)
 */
export interface IUserRepository {
    /**
     * Busca un usuario por su email
     */
    findByEmail(email: string): Promise<User | null>;

    /**
     * Crea un nuevo usuario
     */
    create(email: string): Promise<User>;

    /**
     * Busca un usuario por su ID
     */
    findById(id: string): Promise<User | null>;
}
