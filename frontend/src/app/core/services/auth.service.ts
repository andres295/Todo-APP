import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, catchError, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User, AuthResponse } from '../../models/user.model';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/users`;

    private currentUser: User | null = null;

    login(email: string): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(this.apiUrl, { email }).pipe(
            tap(response => {
                this.currentUser = response.user;
                localStorage.setItem('user', JSON.stringify(response.user));
            })
        );
    }

    logout(): void {
        this.currentUser = null;
        localStorage.removeItem('user');
    }

    getCurrentUser(): User | null {
        if (!this.currentUser) {
            const userJson = localStorage.getItem('user');
            if (userJson) {
                this.currentUser = JSON.parse(userJson);
            }
        }
        return this.currentUser;
    }

    isLoggedIn(): boolean {
        return !!this.getCurrentUser();
    }
}
