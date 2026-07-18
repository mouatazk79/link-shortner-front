import { inject, Injectable, signal } from '@angular/core';
import { StatisticsRepository } from '../domain/statistics.repository';
import { ShortLinkStatisticCountDto } from '../domain/ShortLinkStatisticCountDto.model';
import { TimelineRange } from '../domain/timelinerange.enum';
import { TimelinePoint } from '../domain/timelinepoint.model';

@Injectable({
  providedIn: 'root',
})
export class StatisticsFacade {
  private statsRepository=inject(StatisticsRepository);

  private readonly _osCounts=signal<ShortLinkStatisticCountDto[]>([]);
  osCounts=this._osCounts.asReadonly();

  private readonly _browserCounts=signal<ShortLinkStatisticCountDto[]>([]);
  browserCounts=this._browserCounts.asReadonly();

  private readonly _timeLineStats=signal<TimelinePoint[]>([]);
  timeLineStats=this._timeLineStats.asReadonly();

  private readonly _countryStats=signal<ShortLinkStatisticCountDto[]>([]);
  countryStats=this._countryStats.asReadonly();

  osStatsCounts(){
    this.statsRepository.countStats('OS').subscribe(
      {
            next: data=> this._osCounts.set(data)
      }
    );
  }
  browserStatsCounts(){
    this.statsRepository.countStats('DEVICE').subscribe(
      {
            next: data=> this._browserCounts.set(data)
      }
    );
  }

   countryStatsCounts(){
    this.statsRepository.countStats('COUNTRY').subscribe(
      {
            next: data=> this._countryStats.set(data)
      }
    );
  }

  timeLineRangeStatsData(timeRange:TimelineRange){
    this.statsRepository.timeLineStats(timeRange).subscribe(
      {
        next: data=> this._timeLineStats.set(data)
      }
    );
  }



  
}
