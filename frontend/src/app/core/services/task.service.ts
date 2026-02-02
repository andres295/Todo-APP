import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Task, TasksResponse, TaskResponse } from '../../models/task.model';

@Injectable({
    providedIn: 'root'
})
export class TaskService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/tasks`;

    getTasks(userId: string): Observable<TasksResponse> {
        return this.http.get<TasksResponse>(`${this.apiUrl}?userId=${userId}`);
    }

    createTask(userId: string, title: string, description: string): Observable<TaskResponse> {
        return this.http.post<TaskResponse>(this.apiUrl, { userId, title, description });
    }

    updateTask(id: string, updates: Partial<Task>): Observable<TaskResponse> {
        return this.http.put<TaskResponse>(`${this.apiUrl}/${id}`, updates);
    }

    deleteTask(id: string): Observable<{ message: string; deletedId: string }> {
        return this.http.delete<{ message: string; deletedId: string }>(`${this.apiUrl}/${id}`);
    }
}
