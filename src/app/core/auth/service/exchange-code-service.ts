import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TokenPair } from '../tokenpair/token-pair';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ExchangeCodeService {
    constructor(private http: HttpClient) {}

    exchangeCode(code:string):Observable<TokenPair>{
      const params = new HttpParams()
      .set('code', code);
     return this.http.get<TokenPair>('localhost:8080/auth/code/exchange', { params })
    }


  
}
