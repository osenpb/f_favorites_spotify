import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '../../../helpers/form-utils';
import { LoginRequest } from '../../../interfaces/auth/login-request.interface';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPageComponent {

  private authService = inject(AuthService);
  private fb = inject(FormBuilder);
  private router = inject(Router);

  errorMessage = signal<string>('');

  formUtils = FormUtils;

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]]
  });


  onSubmit() {
    this.loginForm.markAllAsTouched();

    if (this.loginForm.invalid) {
      console.log('Formulario inválido');
      return;
    }

    const loginRequest: LoginRequest = this.loginForm.value as LoginRequest;

    this.authService.login(loginRequest).subscribe({
      next: (user) => {
        console.log('Usuario registrado:', user);
        this.loginForm.reset();
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.errorMessage.set(err.message);
      }
    });
  }




}
