import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskItemComponent } from '../task-item/task-item.component';
import { Task } from '../../../../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, TaskItemComponent],
  template: `
    <div class="task-list">
      <div *ngIf="tasks.length === 0" class="no-tasks">
        No hay tareas pendientes. ¡Disfruta tu día!
      </div>
      <app-task-item 
        *ngFor="let task of tasks; trackBy: trackByTaskId" 
        [task]="task"
        (toggle)="onToggle($event)"
        (edit)="onEdit($event)"
        (delete)="onDelete($event)">
      </app-task-item>
    </div>
  `,
  styles: [`
    .task-list { margin-top: 10px; }
    .no-tasks { text-align: center; padding: 40px; color: #888; background: white; border-radius: 8px; }
  `]
})
export class TaskListComponent {
  @Input() tasks: Task[] = [];
  @Output() toggle = new EventEmitter<Task>();
  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<string>();

  onToggle(task: Task) { this.toggle.emit(task); }
  onEdit(task: Task) { this.edit.emit(task); }
  onDelete(id: string) { this.delete.emit(id); }

  trackByTaskId(index: number, task: Task): string {
    return task.id;
  }
}
