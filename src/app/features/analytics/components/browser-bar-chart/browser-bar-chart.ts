import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { ShortLinkStatisticCountDto } from '../../domain/ShortLinkStatisticCountDto.model';

@Component({
  selector: 'app-browser-bar-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './browser-bar-chart.html',
  styleUrl: './browser-bar-chart.css',
})
export class BrowserBarChart  {
  chartData = signal<ShortLinkStatisticCountDto[]>([]);
  
  maxValue = computed(() => {
    const data = this.chartData();
    return data.length > 0 ? Math.max(...data.map(item => item.total)) : 1;
  });

  getBarWidth(total: number): string {
    return `${(total / this.maxValue()) * 100}%`;
  }
   
 
}
