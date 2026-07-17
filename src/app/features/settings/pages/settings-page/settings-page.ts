import { Component } from '@angular/core';
import { Sidebar } from "../../../../shared/ui/sidebar/sidebar";
import { DeleteAccount } from '../../components/delete-account/delete-account';
import { Sessions } from '../../components/sessions/sessions';
import { Profile } from '../../components/profile/profile';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-settings-page',
  imports: [Sidebar,DeleteAccount,Sessions,Profile,CommonModule],
  templateUrl: './settings-page.html',
  styleUrl: './settings-page.css',
})
export class SettingsPage {
    navItems = [
    { label: 'Profile', icon: '👤', fragment: 'profile' },
    { label: 'Sessions', icon: '💻', fragment: 'sessions' },
    { label: 'Notifications', icon: '🔔', fragment: 'notifications' },
    { label: 'Security', icon: '🔒', fragment: 'security' },
    { label: 'Delete account', icon: '🗑️', fragment: 'delete' }
  ];
 
  activeFragment: string = 'profile';
 
  setActive(fragment: string): void {
    this.activeFragment = fragment;
  }

}
