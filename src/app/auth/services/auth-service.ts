import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { Credentials, Register, User } from '../interfaces/auth.interface'; // Asegúrate de tener estas interfaces
import { catchError, map, of, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private http = inject(HttpClient);
    public currentUser = signal<User | null>(null);
    private readonly baseUrl = `${environment.apiUrl}/v1/Users`;

    // --- Métodos existentes ---
    signIn(credentials: Credentials) {
        return this.http.post<any>(`${this.baseUrl}/Login`, credentials).pipe(
            tap((res) => {
                localStorage.setItem('token', res.token);
                this.currentUser.set(res.user);
            })
        );
    }

    register(register: Register) {
        return this.http.post(`${this.baseUrl}/RegisterUser`, register)
    }


    checkAuthStatus() {
        const token = localStorage.getItem('token');

        if (!token) {
            this.currentUser.set(null);
            return of(false); 
        }

        const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

        return this.http.get<any>(`${this.baseUrl}/CurrentUser`, { headers }).pipe(
            map((res) => {
                this.currentUser.set(res.user); 
                return true;
            }),
            catchError(() => {
                localStorage.removeItem('token');
                this.currentUser.set(null);
                return of(false); 
            })
        );
    }

    isAuthenticated(): boolean {
        return !!this.currentUser();
    }

    logout() {
        localStorage.removeItem('token');
        this.currentUser.set(null);
    }
}