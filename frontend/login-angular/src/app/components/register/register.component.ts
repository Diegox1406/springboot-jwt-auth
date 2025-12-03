import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  username = signal('');
  password = signal('');
  firstName = signal('');
  lastName = signal('');
  country = signal('');
  errorMessage = signal('');
  loading = signal(false);

  onSubmit(): void {
    if (!this.username() || !this.password() || !this.firstName() || !this.lastName() || !this.country()) {
      this.errorMessage.set('Por favor complete todos los campos');
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    this.authService.register({
      username: this.username(),
      password: this.password(),
      firstName: this.firstName(),
      lastName: this.lastName(),
      country: this.country()
    }).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        this.loading.set(false);
        this.errorMessage.set('Error al registrar usuario. El usuario puede ya existir.');
        console.error('Register error:', error);
      }
    });
  }
}
