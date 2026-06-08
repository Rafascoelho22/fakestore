import { Component, OnInit, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { User } from '../../core/models/user.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {
  private auth = inject(AuthService);
  private router = inject(Router);

  user = signal<User | null>(null);
  loading = signal(true);

  ngOnInit(): void {
    const id = this.auth.getUserId();
    if (!id) {
      // No specific user stored, load user 1 as fallback
      this.loadUser(1);
      return;
    }
    this.loadUser(id);
  }

  private loadUser(id: number): void {
    this.auth.getUserById(id).subscribe({
      next: u => { this.user.set(u); this.loading.set(false); },
      error: () => { this.loading.set(false); }
    });
  }

  logout(): void {
    this.auth.logout();
  }
}
