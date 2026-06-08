import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  loading = signal(false);
  error = signal<string | null>(null);
  showPassword = signal(false);

  form = this.fb.group({
    username: ['mor_2314', [Validators.required]],
    password: ['83r5^_', [Validators.required]]
  });

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.error.set(null);

    const { username, password } = this.form.value;

    this.auth.login({ username: username!, password: password! }).subscribe({
      next: () => {
        // Fetch all users and find matching username
        this.auth.getUserByUsername(username!).subscribe({
          next: users => {
            const found = users.find(u => u.username === username);
            if (found) {
              this.auth.setUserId(found.id);
            }
            this.router.navigate(['/profile']);
          },
          error: () => this.router.navigate(['/profile'])
        });
      },
      error: () => {
        this.error.set('Invalid username or password. Try: mor_2314 / 83r5^_');
        this.loading.set(false);
      }
    });
  }
}
