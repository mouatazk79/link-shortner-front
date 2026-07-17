import { CommonModule } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { ShortLinkStatisticCountDto } from '../../domain/ShortLinkStatisticCountDto.model';

@Component({
  selector: 'app-os-bar-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './os-bar-chart.html',
  styleUrl: './os-bar-chart.css',
})
export class OsBarChart  {
  chartData = signal<ShortLinkStatisticCountDto[]>([]);

  maxValue = computed(() => {
    const data = this.chartData();
    return data.length > 0 ? Math.max(...data.map(item => item.total)) : 1;
  });

  getBarWidth(total: number): string {
    return `${(total / this.maxValue()) * 100}%`;
  }
   
 
}
