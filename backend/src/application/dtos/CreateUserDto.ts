import { IsEmail, IsNotEmpty } from 'class-validator';

/**
 * DTO para crear o validar usuario
 */
export class CreateUserDto {
    @IsEmail({}, { message: 'El email debe tener un formato válido' })
    @IsNotEmpty({ message: 'El email es requerido' })
    email!: string;
}
