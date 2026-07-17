import { Observable } from "rxjs";
import { ShortLinkStatisticCountDto } from "./ShortLinkStatisticCountDto.model";
import { TimelineRange } from "./timelinerange.enum";
import { TimelinePoint } from "./timelinepoint.model";

export abstract class StatisticsRepository {
    abstract countStats(field:string):Observable<ShortLinkStatisticCountDto[]>;
    abstract timeLineStats(timeRange:TimelineRange):Observable<TimelinePoint[]>;
}