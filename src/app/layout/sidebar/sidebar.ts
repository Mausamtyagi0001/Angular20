import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgClass, NgFor, NgIf } from '@angular/common';

interface NavItem {
  label: string;
  path: string;
  icon?: string;
  exact?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgClass, NgFor, NgIf],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class Sidebar {
  collapsed = signal(false);

  navItems: NavItem[] = [
    { label: 'Dashboard', path: '/dashboard', icon: '🏠', exact: true },
    { label: 'Home', path: '/home', icon: '🏠', exact: true },
    { label: 'About', path: '/about', icon: 'ℹ️' },

    { label: 'Products', path: '/products', icon: '🛒' },
    { label: 'Orders', path: '/orders', icon: '📦' },
    { label: 'Logout', path: '/login', icon: '🔑' },
  ];

  toggleSidebar() {
    this.collapsed.update(v => !v);
  }
}
