/**
 * User Entity - Domain Layer
 * Representa un usuario en el sistema
 */
export class User {
    constructor(
        public readonly id: string,
        public readonly email: string,
        public readonly createdAt: Date
    ) { }

    /**
     * Valida que el email tenga un formato correcto
     */
    static isValidEmail(email: string): boolean {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}
