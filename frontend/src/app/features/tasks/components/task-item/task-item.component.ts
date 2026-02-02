import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Task } from '../../../../models/task.model';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatCheckboxModule, MatButtonModule, MatIconModule],
  template: `
    <mat-card class="task-card" [class.completed]="task.completed">
      <div class="task-content">
        <mat-checkbox [checked]="task.completed" (change)="onToggle()">
          <span class="task-title">{{ task.title }}</span>
        </mat-checkbox>
        <p class="task-description">{{ task.description }}</p>
        <div class="task-footer">
          <span class="task-date">{{ task.createdAt | date:'short' }}</span>
          <div class="task-actions">
            <button mat-icon-button color="primary" (click)="onEdit()" title="Editar tarea">
              <mat-icon>edit</mat-icon>
            </button>
            <button mat-icon-button color="warn" (click)="onDelete()" title="Eliminar tarea">
              <mat-icon>delete</mat-icon>
            </button>
          </div>
        </div>
      </div>
    </mat-card>
  `,
  styles: [`
    .task-card { margin-bottom: 12px; border-left: 5px solid #3f51b5; transition: transform 0.2s; }
    .task-card:hover { transform: translateY(-2px); box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
    .task-card.completed { border-left-color: #4caf50; opacity: 0.8; }
    .task-content { padding: 12px; }
    .task-title { font-weight: 500; margin-left: 10px; font-size: 1.1em; }
    .task-description { margin: 10px 0; color: #555; font-size: 0.95em; line-height: 1.4; }
    .task-footer { display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #eee; pt: 8px; margin-top: 8px; }
    .task-date { font-size: 0.8em; color: #888; }
    .task-actions { display: flex; gap: 8px; }
    .task-actions button { transform: scale(1.1); }
  `]
})
export class TaskItemComponent {
  @Input({ required: true }) task!: Task;
  @Output() toggle = new EventEmitter<Task>();
  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<string>();

  onToggle() {
    this.toggle.emit(this.task);
  }

  onEdit() {
    this.edit.emit(this.task);
  }

  onDelete() {
    this.delete.emit(this.task.id);
  }
}
