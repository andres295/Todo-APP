import express, { Application } from 'express';
import * as functions from 'firebase-functions';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { DatabaseConnection } from './infrastructure/database/connection';
import userRoutes from './infrastructure/http/routes/userRoutes';
import taskRoutes from './infrastructure/http/routes/taskRoutes';
import { errorHandler } from './infrastructure/http/middlewares/errorHandler';

// Cargar variables de entorno
dotenv.config();

/**
 * Aplicación principal de Express
 * Configuración de middlewares, rutas y seguridad
 */
class App {
    public app: Application;
    private readonly port: number;

    constructor() {
        this.app = express();
        this.port = parseInt(process.env.PORT || '3000', 10);

        this.initializeMiddlewares();
        this.initializeRoutes();
        this.initializeErrorHandling();

        // Ensure DB connection for serverless/functions
        this.connectDatabase().catch(err => console.error('Early DB init error:', err));
    }

    /**
     * Configurar middlewares
     */
    private initializeMiddlewares(): void {
        // Seguridad con Helmet
        this.app.use(helmet());

        // CORS
        const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:4200'];
        this.app.use(
            cors({
                origin: allowedOrigins,
                credentials: true
            })
        );

        // Rate Limiting
        const limiter = rateLimit({
            windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10), // 15 minutos
            max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10),
            message: 'Demasiadas peticiones desde esta IP, por favor intente más tarde'
        });
        this.app.use('/api', limiter);

        // Body parser
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));

        // Health check
        this.app.get('/health', (_req, res) => {
            res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
        });
    }

    /**
     * Configurar rutas
     */
    private initializeRoutes(): void {
        this.app.use('/api/users', userRoutes);
        this.app.use('/api/tasks', taskRoutes);

        // Ruta no encontrada
        this.app.use('*', (_req, res) => {
            res.status(404).json({
                status: 'error',
                message: 'Ruta no encontrada'
            });
        });
    }

    /**
     * Configurar manejo de errores
     */
    private initializeErrorHandling(): void {
        this.app.use(errorHandler);
    }

    /**
     * Conectar a la base de datos (Firebase)
     */
    private async connectDatabase(): Promise<void> {
        const dbConnection = DatabaseConnection.getInstance();
        await dbConnection.connect();
    }

    /**
     * Iniciar servidor
     */
    public async start(): Promise<void> {
        try {
            // Conectar a Firebase
            await this.connectDatabase();

            // Iniciar servidor
            this.app.listen(this.port, () => {
                console.log(`Servidor corriendo en http://localhost:${this.port}`);
                console.log(`Ambiente: ${process.env.NODE_ENV || 'development'}`);
                console.log(`CORS habilitado para: ${process.env.ALLOWED_ORIGINS}`);
            });
        } catch (error) {
            console.error('ERROR: Error al iniciar el servidor:', error);
            process.exit(1);
        }
    }
}

// Iniciar aplicación para desarrollo local
const appInstance = new App();

// Solo iniciamos el servidor si NO estamos en un entorno de funciones de Firebase
if (!process.env.FUNCTIONS_EMULATOR && !process.env.FIREBASE_CONFIG && process.env.NODE_ENV !== 'production') {
    appInstance.start();
}

// Exportar para Firebase Functions
export const api = functions.https.onRequest(appInstance.app);

export default appInstance.app;
