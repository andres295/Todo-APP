import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Task } from '../../../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <form [formGroup]="taskForm" (ngSubmit)="onSubmit()" class="task-form">
      <mat-form-field appearance="outline" class="full-width">
        <mat-label>Título</mat-label>
        <input matInput formControlName="title" placeholder="¿Qué hay que hacer?">
        <mat-error *ngIf="taskForm.get('title')?.hasError('required')">El título es requerido</mat-error>
      </mat-form-field>

      <mat-form-field appearance="outline" class="full-width">
        <mat-label>Descripción</mat-label>
        <textarea matInput formControlName="description" placeholder="Detalles de la tarea..."></textarea>
      </mat-form-field>

      <div class="actions">
        <button mat-button type="button" (click)="onCancel()" *ngIf="isEditing">Cancelar</button>
        <button mat-raised-button color="accent" type="submit" [disabled]="taskForm.invalid" class="submit-btn">
          {{ isEditing ? 'Actualizar Tarea' : 'Agregar Tarea' }}
        </button>
      </div>
    </form>
  `,
  styles: [`
    .task-form { padding: 20px; background: white; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.08); margin-bottom: 30px; border-top: 4px solid #3f51b5; }
    .full-width { width: 100%; margin-bottom: 15px; }
    .actions { display: flex; justify-content: flex-end; gap: 12px; margin-top: 10px; }
    .submit-btn { padding: 0 24px; height: 44px; font-weight: 500; }
  `]
})
export class TaskFormComponent {
  private fb = inject(FormBuilder);

  @Input() set taskToEdit(task: Task | null) {
    if (task) {
      this.isEditing = true;
      this.taskForm.patchValue({
        title: task.title,
        description: task.description
      });
    } else {
      this.isEditing = false;
      this.taskForm.reset();
    }
  }

  @Output() save = new EventEmitter<{ title: string; description: string }>();
  @Output() cancel = new EventEmitter<void>();

  taskForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['']
  });

  isEditing = false;

  onSubmit() {
    if (this.taskForm.valid) {
      this.save.emit({
        title: this.taskForm.value.title!,
        description: this.taskForm.value.description || ''
      });
      this.taskForm.reset();
    }
  }

  onCancel() {
    this.cancel.emit();
    this.taskForm.reset();
  }
}

import { inject } from '@angular/core';
