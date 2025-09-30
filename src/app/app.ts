import { Component, signal, inject } from '@angular/core';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';
import { NgIf } from '@angular/common';
import { Sidebar } from './sidebar/sidebar';
import { Header } from './header/header';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgIf, Sidebar, Header],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  private router = inject(Router);

  // true => hide both header and sidebar
  hideSidebar = signal(false);

  // jinke routes par sidebar/header hide hone chahiye
  private autoHideOn = new Set(['/login', '/logout']);

  constructor() {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(e => {
        const path = new URL(e.urlAfterRedirects, 'http://dummy').pathname;
        this.hideSidebar.set(this.autoHideOn.has(path));
      });
  }

  toggleSidebar() {
    this.hideSidebar.update(v => !v);
  }
}
