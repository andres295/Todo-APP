import { IUserRepository } from '../../../../domain/repositories/IUserRepository';
import { User } from '../../../../domain/entities/User';
import { DatabaseConnection } from '../../connection';
import * as admin from 'firebase-admin';

/**
 * Implementación del repositorio de usuarios con Firebase Firestore
 * Implementa la interfaz IUserRepository (Inversión de Dependencias)
 */
export class FirebaseUserRepository implements IUserRepository {
    private readonly collectionName = 'users';
    private get db() {
        return DatabaseConnection.getInstance().db;
    }

    async findByEmail(email: string): Promise<User | null> {
        const querySnapshot = await this.db.collection(this.collectionName)
            .where('email', '==', email.toLowerCase())
            .limit(1)
            .get();

        if (querySnapshot.empty) {
            return null;
        }

        const doc = querySnapshot.docs[0];
        const data = doc.data();

        return new User(
            doc.id,
            data.email,
            data.createdAt?.toDate() || new Date()
        );
    }

    async create(email: string): Promise<User> {
        const newUser = {
            email: email.toLowerCase(),
            createdAt: admin.firestore.FieldValue.serverTimestamp()
        };

        const docRef = await this.db.collection(this.collectionName).add(newUser);
        const savedDoc = await docRef.get();
        const data = savedDoc.data()!;

        return new User(
            docRef.id,
            data.email,
            data.createdAt?.toDate() || new Date()
        );
    }

    async findById(id: string): Promise<User | null> {
        const doc = await this.db.collection(this.collectionName).doc(id).get();

        if (!doc.exists) {
            return null;
        }

        const data = doc.data()!;
        return new User(
            doc.id,
            data.email,
            data.createdAt?.toDate() || new Date()
        );
    }
}
