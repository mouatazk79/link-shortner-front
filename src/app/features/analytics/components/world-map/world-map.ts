import { Component, ElementRef, OnInit, ViewChild, signal } from '@angular/core';
import { ShortLinkStatisticCountDto } from '../../domain/ShortLinkStatisticCountDto.model';
import * as d3 from 'd3';
import * as topojson from 'topojson-client';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-world-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './world-map.html',
  styleUrl: './world-map.css',
})
export class WorldMap implements OnInit {
  @ViewChild('mapContainer', { static: true }) mapContainer!: ElementRef<HTMLDivElement>;

  // Signals guarantee the view updates once data arrives or an error occurs,
  // regardless of zone.js / zoneless change detection setup.
  public loading = signal(true);
  public errorMessage = signal<string | null>(null);

  // Fixes mismatches between your DTO's country names and the TopoJSON's names
  private nameAliases: Record<string, string> = {
    'USA': 'United States of America',
    'US': 'United States of America',
    'United States': 'United States of America',
    'UK': 'United Kingdom',
    'South Korea': 'South Korea',
    'Russia': 'Russia'
  };

  public stats: ShortLinkStatisticCountDto[] = [
    { value: 'India', total: 38332521 },
    { value: 'New Zealand', total: 19651127 },
    { value: 'Pakistan', total: 3090416 }
  ];

  // Consider hosting this JSON in src/assets instead of relying on a CDN —
  // see note in chat for why that's more robust.
  private readonly TOPO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';
  private readonly FETCH_TIMEOUT_MS = 10000;

  ngOnInit(): void {
    this.loadData();
  }

  private async loadData(): Promise<void> {
    this.loading.set(true);
    this.errorMessage.set(null);

    try {
      const worldTopo = await this.fetchWithTimeout(this.TOPO_URL, this.FETCH_TIMEOUT_MS);
      this.render(worldTopo, this.stats ?? []);
      this.loading.set(false);
    } catch (err) {
      console.error('World map failed to load:', err);
      const timedOut = err instanceof DOMException && err.name === 'AbortError';
      this.errorMessage.set(
        timedOut
          ? 'Loading the map timed out. Check your connection and try again.'
          : 'Failed to load map or link statistics.'
      );
      this.loading.set(false);
    }
  }

  // Native fetch() has no built-in timeout. A slow/blocked CDN request
  // (firewall, ad-blocker, offline, DNS issue) can hang indefinitely with
  // no error and no rejection — that's what made the UI look "stuck loading".
  private async fetchWithTimeout(url: string, timeoutMs: number): Promise<any> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }

  private render(worldTopo: any, stats: ShortLinkStatisticCountDto[]): void {
    const width = 960;
    const height = 500;

    const countries: any = topojson.feature(worldTopo, worldTopo.objects.countries);

    const svg = d3.select(this.mapContainer.nativeElement)
      .append('svg')
      .attr('viewBox', `0 0 ${width} ${height}`)
      .style('width', '100%')
      .style('height', 'auto');

    const projection = d3.geoNaturalEarth1().fitSize([width, height], countries);
    const path = d3.geoPath(projection);

    // Draw base map
    svg.append('g')
      .selectAll('path')
      .data(countries.features)
      .join('path')
      .attr('d', path as any)
      .attr('fill', '#e5e7eb')
      .attr('stroke', '#ffffff')
      .attr('stroke-width', 0.5);

    // Tooltip
    const tooltip = d3.select(this.mapContainer.nativeElement)
      .append('div')
      .attr('class', 'map-tooltip')
      .style('opacity', 0);

    // Match each stat to a country feature by name, get its centroid
    const bubbleData = stats
      .map(stat => {
        const targetName = this.nameAliases[stat.value] ?? stat.value;
        const feature = countries.features.find(
          (f: any) => f.properties.name?.toLowerCase() === targetName.toLowerCase()
        );
        if (!feature) return null;
        const centroid = projection(d3.geoCentroid(feature));
        return centroid ? { ...stat, x: centroid[0], y: centroid[1] } : null;
      })
      .filter((d): d is NonNullable<typeof d> => d !== null);

    const maxTotal = d3.max(bubbleData, d => d.total) ?? 1;
    const radiusScale = d3.scaleSqrt().domain([0, maxTotal]).range([4, 40]);

    svg.append('g')
      .selectAll('circle')
      .data(bubbleData)
      .join('circle')
      .attr('cx', d => d.x)
      .attr('cy', d => d.y)
      .attr('r', d => radiusScale(d.total))
      .attr('fill', '#2563eb')
      .attr('fill-opacity', 0.6)
      .attr('stroke', '#1e3a8a')
      .attr('stroke-width', 1)
      .on('mouseover', (event, d) => {
        tooltip.style('opacity', 1)
          .html(`<strong>${d.value}</strong>: ${d.total.toLocaleString()}`);
      })
      .on('mousemove', (event) => {
        tooltip.style('left', `${event.offsetX + 12}px`)
          .style('top', `${event.offsetY + 12}px`);
      })
      .on('mouseout', () => tooltip.style('opacity', 0));
  }
}