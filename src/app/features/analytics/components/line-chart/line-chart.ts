import { Component, output, signal, SimpleChanges } from '@angular/core';
import { SvgPoint } from '../../domain/svgpoint.model';
import { TimelinePoint } from '../../domain/timelinepoint.model';
import { TimelineRange } from '../../domain/timelinerange.enum';
import { CommonModule } from '@angular/common';
import { firstValueFrom, Subject } from 'rxjs';
import { ChangeRequest } from '../../../shared-kernel/domain/changerequest.model';


@Component({
  selector: 'app-line-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './line-chart.html',
  styleUrl: './line-chart.css',
})
export class LineChart  {
data = signal<TimelinePoint[]>([]);
  
  public TimelineRange = TimelineRange;
  public selectedRange: TimelineRange = TimelineRange.LAST_WEEK;

  changedRange=output<ChangeRequest<TimelineRange>>()
  
  public ranges = [
    { label: '7D', value: TimelineRange.LAST_WEEK },
    { label: '1M', value: TimelineRange.LAST_MONTH },
    { label: '6M', value: TimelineRange.LAST_6_MONTHS },
    { label: '1Y', value: TimelineRange.LAST_YEAR }
  ];

  // SVG Dimensions and Setup
  public svgWidth = 800;
  public svgHeight = 300;
  public padding = { top: 20, right: 20, bottom: 40, left: 40 };
  
  public svgPoints: SvgPoint[] = [];
  public linePath = '';
  public areaPath = '';
  public yAxisTicks: { value: number; y: number }[] = [];
  public xAxisTicks: { label: string; x: number }[] = [];

  // Tooltip State
  public hoveredPoint: SvgPoint | null = null;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data']) {
      this.calculateChart();
    }
  }

  async setRange(range: TimelineRange) {
    const response$ = new Subject<boolean>();
    this.selectedRange = range;
    this.changedRange.emit({
      value:range,
      response$
    });
    const success = await firstValueFrom(response$);
    if(success){
      this.calculateChart();
    }
  }

  private calculateChart(): void {
    const filteredData = this.filterDataByRange(this.data(), this.selectedRange);
    if (filteredData.length === 0) {
      this.svgPoints = [];
      this.linePath = '';
      this.areaPath = '';
      return;
    }

    const usableWidth = this.svgWidth - this.padding.left - this.padding.right;
    const usableHeight = this.svgHeight - this.padding.top - this.padding.bottom;

    // Calculate Min/Max for Scaling
    const timestamps = filteredData.map(d => new Date(d.date).getTime());
    const minTime = Math.min(...timestamps);
    const maxTime = Math.max(...timestamps);
    
    const counts = filteredData.map(d => d.count);
    const maxCount = Math.max(...counts, 5); // Fallback max to 5 if all counts are 0
    const minCount = 0; // Always start Y axis at 0

    // 1. Calculate Grid Ticks
    this.yAxisTicks = [0, 0.25, 0.5, 0.75, 1].map(fraction => {
      const value = Math.round(maxCount * fraction);
      return {
        value,
        y: this.svgHeight - this.padding.bottom - (fraction * usableHeight)
      };
    });

    // 2. Map Data to SVG Points
    this.svgPoints = filteredData.map(p => {
      const time = new Date(p.date).getTime();
      // Normalize X between 0 and 1
      const xNorm = maxTime === minTime ? 0.5 : (time - minTime) / (maxTime - minTime);
      // Normalize Y between 0 and 1
      const yNorm = p.count / maxCount;

      return {
        x: this.padding.left + (xNorm * usableWidth),
        y: this.svgHeight - this.padding.bottom - (yNorm * usableHeight),
        original: p
      };
    });

    // Create evenly spaced X-axis labels (max 6)
    const step = Math.max(1, Math.floor(this.svgPoints.length / 5));
    this.xAxisTicks = this.svgPoints.filter((_, i) => i % step === 0).map(p => ({
      label: new Date(p.original.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      x: p.x
    }));

    // 3. Generate SVG Paths
    this.linePath = this.svgPoints.map((p, i) => (i === 0 ? 'M' : 'L') + ` ${p.x},${p.y}`).join(' ');
    
    const firstP = this.svgPoints[0];
    const lastP = this.svgPoints[this.svgPoints.length - 1];
    const bottomY = this.svgHeight - this.padding.bottom;
    
    this.areaPath = `${this.linePath} L ${lastP.x},${bottomY} L ${firstP.x},${bottomY} Z`;
  }

  private filterDataByRange(data: TimelinePoint[], range: TimelineRange): TimelinePoint[] {
    const cutoff = new Date();
    switch (range) {
      case TimelineRange.LAST_WEEK: cutoff.setDate(cutoff.getDate() - 7); break;
      case TimelineRange.LAST_MONTH: cutoff.setMonth(cutoff.getMonth() - 1); break;
      case TimelineRange.LAST_6_MONTHS: cutoff.setMonth(cutoff.getMonth() - 6); break;
      case TimelineRange.LAST_YEAR: cutoff.setFullYear(cutoff.getFullYear() - 1); break;
    }

    return data
      .filter(p => new Date(p.date) >= cutoff)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }
}