import { inject, Injectable } from '@angular/core';
import { ShortLinkRepository } from '../domain/short-link.repository';
import { Observable } from 'rxjs';
import { ShortLink } from '../domain/short-link.model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ShortLinkApi extends ShortLinkRepository{
  private http=inject(HttpClient);
  private constants=environment;
  private readonly shortlinksUrl='/shortlinks'
  override addShortLink(shortLink: ShortLink): Observable<void> {
   return this.http.post<void>(this.constants.apiUrl+this.shortlinksUrl,shortLink);
  }
  override editShortLink(shortLink: ShortLink): Observable<ShortLink> {
   return this.http.patch<ShortLink>(this.constants.apiUrl+this.shortlinksUrl,shortLink);
  }
  override deleteShortLink(shortLinkId: string): Observable<void> {
   return this.http.delete<void>(this.constants.apiUrl+this.shortlinksUrl+'/'+shortLinkId);
  }
  override shortLinks(): Observable<ShortLink[]> {
    return this.http.get<ShortLink[]>(this.constants.apiUrl+this.shortlinksUrl);
  } 
  
}
