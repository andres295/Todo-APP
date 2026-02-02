import { Request, Response, NextFunction } from 'express';
import { validate, ValidationError } from 'class-validator';
import { plainToInstance } from 'class-transformer';

/**
 * Middleware para validar DTOs usando class-validator
 * Factory Pattern para crear validadores específicos
 */
export const validateDto = (dtoClass: any) => {
    return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            // Transformar el body a una instancia del DTO
            const dtoInstance = plainToInstance(dtoClass, req.body);

            // Validar
            const errors: ValidationError[] = await validate(dtoInstance);

            if (errors.length > 0) {
                // Formatear errores
                const formattedErrors = errors.map((error) => ({
                    property: error.property,
                    constraints: error.constraints
                }));

                res.status(400).json({
                    status: 'error',
                    message: 'Errores de validación',
                    errors: formattedErrors
                });
                return;
            }

            // Si pasa la validación, reemplazar el body con la instancia validada
            req.body = dtoInstance;
            next();
        } catch (error) {
            next(error);
        }
    };
};
