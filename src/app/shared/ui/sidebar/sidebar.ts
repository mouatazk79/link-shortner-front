import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  readonly navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: 'dashboard' },
    { label: 'Links', path: '/shortlinks', icon: 'links' },
    { label: 'Analytics', path: '/analytics', icon: 'analytics' },
    { label: 'Settings', path: '/settings', icon: 'settings' },
  ];

  readonly profile = {
    name: 'Alex Johnson',
    location: 'Lagos, Nigeria',
    photoUrl: '',
  };
}
