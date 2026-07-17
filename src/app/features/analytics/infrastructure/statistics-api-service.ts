import { inject, Injectable } from '@angular/core';
import { StatisticsRepository } from '../domain/statistics.repository';
import { Observable } from 'rxjs';
import { ShortLinkStatisticCountDto } from '../domain/ShortLinkStatisticCountDto.model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { TimelinePoint } from '../domain/timelinepoint.model';
import { TimelineRange } from '../domain/timelinerange.enum';

@Injectable({
  providedIn: 'root',
})
export class StatisticsApiService implements StatisticsRepository{
 
    private http=inject(HttpClient);
   countStats(field:string): Observable<ShortLinkStatisticCountDto[]> {
    return this.http.get<ShortLinkStatisticCountDto[]>(environment.apiUrl+'/stats/count/count/'+field);
  }
    timeLineStats(timeRange: TimelineRange): Observable<TimelinePoint[]> {
    return this.http.get<TimelinePoint[]>(environment.apiUrl+'/stats/timeline/'+timeRange);
  }
  
}
