import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { Register } from '../../interfaces/auth.interface';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule], 
  templateUrl: './register.html',
})
export class RegisterPage {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router)

  public registerForm = this.fb.group({

    username: ['', [Validators.required]],
    name:     ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    role:     ['Admin'] // Valor por defecto 'Admin'
  });

    public message = signal<string | null>(null);
  public isLoading = signal<boolean>(false);


  onSubmit() {
    if (this.registerForm.invalid) return;

    const data = this.registerForm.value;
    
    const registerData : Register = {
      username: data.username ?? '',
      name: data.name ?? '',
      password: data.password ?? '',
      role: data.role ?? ''
    }
    

      this.authService.register(registerData).subscribe({
        next: () => {
          this.message.set('¡Usuario creado con éxito! Redirigiendo...');
          setTimeout(() => {
        this.router.navigate(['/auth/login']);
      }, 1000);
        },
        error: (err) => {
          this.isLoading.set(false)
          this.message.set('Revise que l');
          console.error('Error en el login', err);
        },
        complete: () => this.isLoading.set(false),
      })
  }
}