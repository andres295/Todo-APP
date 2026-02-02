import { ITaskRepository } from '../../../../domain/repositories/ITaskRepository';
import { Task } from '../../../../domain/entities/Task';
import { DatabaseConnection } from '../../connection';
import * as admin from 'firebase-admin';

/**
 * Implementación del repositorio de tareas con Firebase Firestore
 * Implementa la interfaz ITaskRepository (Inversión de Dependencias)
 */
export class FirebaseTaskRepository implements ITaskRepository {
    private readonly collectionName = 'tasks';
    private get db() {
        return DatabaseConnection.getInstance().db;
    }

    async findByUserId(userId: string): Promise<Task[]> {
        const querySnapshot = await this.db.collection(this.collectionName)
            .where('userId', '==', userId)
            .get();

        return querySnapshot.docs.map(doc => {
            const data = doc.data();
            return new Task(
                doc.id,
                data.userId,
                data.title,
                data.description,
                data.completed,
                data.createdAt?.toDate() || new Date(),
                data.updatedAt?.toDate() || new Date()
            );
        });
    }

    async create(userId: string, title: string, description: string): Promise<Task> {
        const newTask = {
            userId,
            title,
            description,
            completed: false,
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
            updatedAt: admin.firestore.FieldValue.serverTimestamp()
        };

        const docRef = await this.db.collection(this.collectionName).add(newTask);
        const savedDoc = await docRef.get();
        const data = savedDoc.data()!;

        return new Task(
            docRef.id,
            data.userId,
            data.title,
            data.description,
            data.completed,
            data.createdAt?.toDate() || new Date(),
            data.updatedAt?.toDate() || new Date()
        );
    }

    async findById(id: string): Promise<Task | null> {
        const doc = await this.db.collection(this.collectionName).doc(id).get();

        if (!doc.exists) {
            return null;
        }

        const data = doc.data()!;
        return new Task(
            doc.id,
            data.userId,
            data.title,
            data.description,
            data.completed,
            data.createdAt?.toDate() || new Date(),
            data.updatedAt?.toDate() || new Date()
        );
    }

    async update(
        id: string,
        title?: string,
        description?: string,
        completed?: boolean
    ): Promise<Task | null> {
        const updateData: any = {
            updatedAt: admin.firestore.FieldValue.serverTimestamp()
        };

        if (title !== undefined) updateData.title = title;
        if (description !== undefined) updateData.description = description;
        if (completed !== undefined) updateData.completed = completed;

        const docRef = this.db.collection(this.collectionName).doc(id);
        await docRef.update(updateData);

        const updatedDoc = await docRef.get();
        if (!updatedDoc.exists) return null;

        const data = updatedDoc.data()!;
        return new Task(
            updatedDoc.id,
            data.userId,
            data.title,
            data.description,
            data.completed,
            data.createdAt?.toDate() || new Date(),
            data.updatedAt?.toDate() || new Date()
        );
    }

    async delete(id: string): Promise<boolean> {
        try {
            await this.db.collection(this.collectionName).doc(id).delete();
            return true;
        } catch (error) {
            return false;
        }
    }
}
