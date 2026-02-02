import * as admin from 'firebase-admin';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Database connection handler (Firestore)
 */
export class DatabaseConnection {
    private static instance: DatabaseConnection;
    private _db: admin.firestore.Firestore | null = null;

    private constructor() { }

    /**
     * Singleton Pattern - Una única instancia de conexión
     */
    public static getInstance(): DatabaseConnection {
        if (!DatabaseConnection.instance) {
            DatabaseConnection.instance = new DatabaseConnection();
        }
        return DatabaseConnection.instance;
    }

    /**
     * Conectar a Firebase
     * Nota: En desarrollo local sin serviceAccountKey, se puede usar el emulador
     * o una configuración por defecto si las variables de entorno están presentes.
     */
    public async connect(): Promise<void> {
        try {
            if (admin.apps.length === 0) {
                const serviceAccountPath = path.join(process.cwd(), 'serviceAccountKey.json');

                if (fs.existsSync(serviceAccountPath)) {
                    const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));
                    admin.initializeApp({
                        credential: admin.credential.cert(serviceAccount)
                    });
                    console.log('Firebase inicializado con archivo de credenciales');
                } else {
                    // Intento de inicialización por defecto (requiere variables de entorno)
                    admin.initializeApp();
                    console.log('Firebase inicializado con credenciales de entorno');
                }
            }

            this._db = admin.firestore();
            console.log('Firebase connected successfully');
        } catch (error) {
            console.error('Core DB connection error:', error);
        }
    }

    public get db(): admin.firestore.Firestore {
        if (!this._db) {
            throw new Error('Debe conectar a la base de datos antes de usarla');
        }
        return this._db;
    }

    /**
     * Terminate sessions
     */
    public async disconnect(): Promise<void> {
        // Firebase Admin SDK manages lifecycle automatically
        console.log('Finalizando sesiones de Firebase');
    }
}
