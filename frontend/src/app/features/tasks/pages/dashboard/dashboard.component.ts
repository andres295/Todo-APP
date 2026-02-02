import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatDialogModule } from '@angular/material/dialog';
import { TaskListComponent } from '../../components/task-list/task-list.component';
import { TaskFormComponent } from '../../components/task-form/task-form.component';
import { TaskService } from '../../../../core/services/task.service';
import { AuthService } from '../../../../core/services/auth.service';
import { Task } from '../../../../models/task.model';
import { User } from '../../../../models/user.model';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog.component';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [
        CommonModule,
        MatToolbarModule,
        MatButtonModule,
        MatIconModule,
        MatSnackBarModule,
        MatDialogModule,
        TaskListComponent,
        TaskFormComponent
    ],
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
    private taskService = inject(TaskService);
    private authService = inject(AuthService);
    private router = inject(Router);
    private snackBar = inject(MatSnackBar);
    private dialog = inject(MatDialog);

    user: User | null = null;
    tasks: Task[] = [];
    editingTask: Task | null = null;
    loading = false;

    ngOnInit() {
        this.user = this.authService.getCurrentUser();
        if (!this.user) {
            this.router.navigate(['/login']);
            return;
        }
        this.loadTasks();
    }

    loadTasks() {
        if (!this.user) return;
        this.loading = true;
        this.taskService.getTasks(this.user.id).subscribe({
            next: (response) => {
                this.tasks = response.tasks;
                this.loading = false;
            },
            error: () => {
                this.loading = false;
                this.snackBar.open('Error al cargar tareas', 'Cerrar', { duration: 3000 });
            }
        });
    }

    onSaveTask(event: { title: string; description: string }) {
        if (!this.user) return;

        if (this.editingTask) {
            this.taskService.updateTask(this.editingTask.id, event).subscribe({
                next: () => {
                    this.snackBar.open('Tarea actualizada', 'Ok', { duration: 2000 });
                    this.editingTask = null;
                    this.loadTasks();
                }
            });
        } else {
            this.taskService.createTask(this.user.id, event.title, event.description).subscribe({
                next: () => {
                    this.snackBar.open('Tarea creada', 'Ok', { duration: 2000 });
                    this.loadTasks();
                }
            });
        }
    }

    onToggleTask(task: Task) {
        this.taskService.updateTask(task.id, { completed: !task.completed }).subscribe({
            next: () => this.loadTasks()
        });
    }

    onEditTask(task: Task) {
        this.editingTask = task;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    onDeleteTask(id: string) {
        const dialogRef = this.dialog.open(ConfirmDialogComponent, {
            width: '400px',
            data: {
                title: 'Eliminar Tarea',
                message: '¿Estás seguro de que deseas eliminar esta tarea?',
                confirmText: 'Eliminar',
                cancelText: 'Cancelar'
            }
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.taskService.deleteTask(id).subscribe({
                    next: () => {
                        this.snackBar.open('Tarea eliminada', 'Ok', { duration: 2000 });
                        this.loadTasks();
                    }
                });
            }
        });
    }

    onCancelEdit() {
        this.editingTask = null;
    }

    logout() {
        this.authService.logout();
        this.router.navigate(['/login']);
    }
}
