import { Component } from '@angular/core';
import { Sidebar } from '../../../../shared/ui/sidebar/sidebar';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [Sidebar],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.css',
})
export class DashboardPage {

}
