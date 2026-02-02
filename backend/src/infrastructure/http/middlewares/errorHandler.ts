import { Request, Response, NextFunction } from 'express';
import { AppError } from '../../../shared/errors/AppError';

/**
 * Middleware global de manejo de errores
 * Debe ser el último middleware en la cadena
 */
export const errorHandler = (
    err: Error,
    _req: Request,
    res: Response,
    _next: NextFunction
): void => {
    // Si es un error operacional conocido
    if (err instanceof AppError) {
        res.status(err.statusCode).json({
            status: 'error',
            message: err.message
        });
        return;
    }

    // Validation error
    if (err.name === 'ValidationError') {
        res.status(400).json({
            status: 'error',
            message: 'Error de validación',
            details: err.message
        });
        return;
    }

    // Cast error (invalid ID)
    if (err.name === 'CastError') {
        res.status(400).json({
            status: 'error',
            message: 'ID inválido'
        });
        return;
    }

    // Error desconocido
    console.error('ERROR: Error no manejado:', err);
    res.status(500).json({
        status: 'error',
        message: 'Error interno del servidor'
    });
};
