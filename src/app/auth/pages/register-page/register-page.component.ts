import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RegisterRequest } from '../../../interfaces/auth/register-request.interface';
import { FormUtils } from '../../../helpers/form-utils';
import { Router, RouterLink } from '@angular/router';


@Component({
  selector: 'app-register-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterPageComponent {

  private authService = inject(AuthService);
  private fb = inject(FormBuilder);
  private router = inject(Router);

  formUtils = FormUtils;

  registerForm: FormGroup = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(4)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]]
  });


  onSubmit() {
    this.registerForm.markAllAsTouched();

    if (this.registerForm.invalid) {
      console.log('Formulario inválido');
      return;
    }

    const registerRequest: RegisterRequest = this.registerForm.value as RegisterRequest;

    this.authService.register(registerRequest).subscribe({
      next: (user) => {
        console.log('Usuario registrado:', user);
        this.registerForm.reset();
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        console.error('Error durante el registro:', err);
      }
    });
  }
}
