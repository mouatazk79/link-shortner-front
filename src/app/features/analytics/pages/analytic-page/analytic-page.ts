import { AfterViewInit, Component, computed, inject, viewChild } from '@angular/core';
import { OsBarChart } from '../../components/os-bar-chart/os-bar-chart';
import { BrowserBarChart } from "../../components/browser-bar-chart/browser-bar-chart";
import { StatisticsFacade } from '../../application/statistics-facade';
import { LineChart } from "../../components/line-chart/line-chart";
import { TimelineRange } from '../../domain/timelinerange.enum';
import { ChangeRequest } from '../../../shared-kernel/domain/changerequest.model';
import { WorldMap } from "../../components/world-map/world-map";

@Component({
  selector: 'app-analytic-page',
  standalone: true,
  imports: [OsBarChart, BrowserBarChart, LineChart, WorldMap],
  templateUrl: './analytic-page.html',
  styleUrl: './analytic-page.css',
})
export class AnalyticPage implements AfterViewInit{
  private statisticsFacade=inject(StatisticsFacade);
  osBarChart= viewChild(OsBarChart);
  browserBarChart = viewChild(BrowserBarChart);
  lineChart=viewChild(LineChart);
  worldMap=viewChild(WorldMap);
  ngAfterViewInit(): void {
    this.statisticsFacade.osStatsCounts()
    this.statisticsFacade.browserStatsCounts()
    this.statisticsFacade.timeLineRangeStatsData(TimelineRange.LAST_7_DAYS)
    this.statisticsFacade.countryStatsCounts()

    this.osBarChart()?.chartData.set(this.statisticsFacade.osCounts());
    this.browserBarChart()?.chartData.set(this.statisticsFacade.browserCounts());
    this.lineChart()?.data.set(this.statisticsFacade.timeLineStats());
    this.worldMap()?.stats.set(this.statisticsFacade.countryStats());
  }

  changeRange(event: ChangeRequest<TimelineRange>){
     this.statisticsFacade.timeLineRangeStatsData(event.value);
     this.lineChart()?.data.update(this.statisticsFacade.timeLineStats);
     event.response$.next(true);
     event.response$.complete();
  }



 
}
