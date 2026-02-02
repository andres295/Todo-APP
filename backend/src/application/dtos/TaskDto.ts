import { IsString, IsNotEmpty, IsBoolean, IsOptional, MinLength } from 'class-validator';

/**
 * DTO para crear tarea
 */
export class CreateTaskDto {
    @IsString({ message: 'El userId debe ser un string' })
    @IsNotEmpty({ message: 'El userId es requerido' })
    userId!: string;

    @IsString({ message: 'El título debe ser un string' })
    @IsNotEmpty({ message: 'El título es requerido' })
    @MinLength(3, { message: 'El título debe tener al menos 3 caracteres' })
    title!: string;

    @IsString({ message: 'La descripción debe ser un string' })
    @IsNotEmpty({ message: 'La descripción es requerida' })
    description!: string;
}

/**
 * DTO para actualizar tarea
 */
export class UpdateTaskDto {
    @IsOptional()
    @IsString({ message: 'El título debe ser un string' })
    @MinLength(3, { message: 'El título debe tener al menos 3 caracteres' })
    title?: string;

    @IsOptional()
    @IsString({ message: 'La descripción debe ser un string' })
    description?: string;

    @IsOptional()
    @IsBoolean({ message: 'El campo completed debe ser un booleano' })
    completed?: boolean;
}
