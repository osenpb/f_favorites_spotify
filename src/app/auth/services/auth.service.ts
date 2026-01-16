import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { catchError, map, Observable, of, tap, throwError } from 'rxjs';

import { rxResource } from '@angular/core/rxjs-interop';
import { UserResponse } from '../../interfaces/auth/user-response.interface';
import { RegisterRequest } from '../../interfaces/auth/register-request.interface';
import { LoginRequest } from '../../interfaces/auth/login-request.interface';
import { AuthResponse } from '../../interfaces/auth/auth-response.interface';
import { environment } from '../../../environments/environment';
type AuthStatus = 'checking' | 'authenticated' | 'not-authenticated';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly API_URL = `${environment.apiUrl}/auth`;
  private http = inject(HttpClient);

  private _authStatus = signal<AuthStatus>('checking');
  private _user = signal<UserResponse | null>(null);
  private _token = signal<string | null>(localStorage.getItem('token'));


  authStatus = computed(() => {
    if (this._authStatus() === 'checking') return 'checking';
    if (this._user()) return 'authenticated';
    return 'not-authenticated';
  });

  user = computed<UserResponse | null>(() => this._user());
  token = computed(() => this._token());

  isAuthenticated = computed(() => this.authStatus() === 'authenticated');
  isChecking = computed(() => this.authStatus() === 'checking');

  checkStatusResource = rxResource({
    stream: () => this.checkAuthStatus()
  });


  register(registerRequest: RegisterRequest) {
    return this.http.post(`${this.API_URL}/register`, registerRequest);
  }

  login(loginRequest: LoginRequest) {
    return this.http.post<{ userResponse: UserResponse; token: string }>(`${this.API_URL}/login`, loginRequest)
      .pipe(
        tap(resp => this.handleAuthSuccess(resp)),
        catchError((error: HttpErrorResponse) => {
          let message = 'Error al iniciar sesión';

          if (error.status === 403) {
            message = 'El correo o la contraseña no son correctos';
          } else if (error.status === 401) {
            message = 'No se pudo autenticar, verifique su correo y contraseña';
          }
          else if (error.status === 0) {
            message = 'No se pudo conectar con el servidor';
          }

          return throwError(() => new Error(message));

        }),
      );
  }

  logout() {
    this._user.set(null);
    this._token.set(null);
    this._authStatus.set('not-authenticated');
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
  }


checkAuthStatus(): Observable<boolean> {
  const token = this._token();

  if (!token) {
    this._authStatus.set('not-authenticated');
    return of(false);
  }

  return this.http
    .get<AuthResponse>(`${this.API_URL}/check-status`)
    .pipe(
      tap(resp => this.handleAuthSuccess(resp)),
      map(() => true),
      catchError(() => {
        this._authStatus.set('not-authenticated');
        return of(false);
      })
    );
}

  checkStatus() {

    const token = this._token();
    if (!token) {
      this._authStatus.set('not-authenticated');
      this.logout();
      return of(false);
    }

    return this.http
      .get<AuthResponse>(`${this.API_URL}/check-status`)
      .pipe(
        tap(resp => this.handleAuthSuccess(resp)),
        map(() => true),
        catchError((error: any) => this.handleError(error))
      );
  }

  private handleError(error: any) {
    this.logout();
    return of(false);
  }

  private handleAuthSuccess(resp: AuthResponse): boolean {

    this._token.set(resp.token);
    this._user.set(resp.userResponse);
    this._authStatus.set('authenticated');

    localStorage.setItem('token', resp.token);
    return true;
  }
}
