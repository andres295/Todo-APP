/**
 * Task Entity - Domain Layer
 * Representa una tarea en el sistema
 */
export class Task {
    constructor(
        public readonly id: string,
        public readonly userId: string,
        public title: string,
        public description: string,
        public completed: boolean,
        public readonly createdAt: Date,
        public updatedAt: Date
    ) { }

    /**
     * Marca la tarea como completada
     */
    markAsCompleted(): void {
        this.completed = true;
        this.updatedAt = new Date();
    }

    /**
     * Marca la tarea como pendiente
     */
    markAsPending(): void {
        this.completed = false;
        this.updatedAt = new Date();
    }

    /**
     * Actualiza los datos de la tarea
     */
    update(title?: string, description?: string, completed?: boolean): void {
        if (title !== undefined) this.title = title;
        if (description !== undefined) this.description = description;
        if (completed !== undefined) this.completed = completed;
        this.updatedAt = new Date();
    }
}
