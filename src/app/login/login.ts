import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  email = '';
  password = '';
  loading = false;
  error: string | null = null;

  constructor(private router: Router) { }

  onSubmit() {
    this.error = null;
    this.loading = true;
    setTimeout(() => {
      this.loading = false;
      this.router.navigateByUrl('/dashboard');
    }, 500);
  }

  createAccount() {
    this.router.navigateByUrl('/create');
  }

  forgotPassward() {
    this.router.navigateByUrl('/forgotpassward');
  }

  logout() {
    this.router.navigateByUrl('/logout');
  }

}
