import { Component, inject, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { AuthService } from "../../services/auth-service";

@Component({
  selector: 'login-page',
  templateUrl: './login-page.html',
  imports: [ReactiveFormsModule, RouterLink],
  standalone: true,
})
export class LoginPageComponent {

  private fb = inject(FormBuilder)
  private authService = inject(AuthService);
  private router = inject(Router);

  public errorMessage = signal<string | null>(null);
  public isLoading = signal<boolean>(false);

  public loginForm = this.fb.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]]
  })

  onSubmit() {
    if (this.loginForm.invalid) return
    this.errorMessage.set(null)
    const credentials = {
      username: this.loginForm.value.username ?? '',
      password: this.loginForm.value.password ?? '',
    }

    this.authService.signIn(credentials).subscribe({
      next: (response) => {
        this.router.navigate(['/home']); 
      },
      error: (err) => {
        this.isLoading.set(false);
        const apiMessage = err.error?.message || 'Ocurrió un error inesperado';
        this.errorMessage.set(apiMessage);
        console.error('Error en el login', err);
      },
      complete: () => this.isLoading.set(false)
    })

  }

}