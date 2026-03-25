import { inject, Injectable } from '@angular/core';
import { LoginRepository } from '../domain/login.repository';
import { Observable } from 'rxjs';
import { LoginRequest } from '../domain/login-request.model';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class LoginApiService implements LoginRepository{
  private http=inject(HttpClient);

   OttGenerate(loginRequest: LoginRequest): Observable<void> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded'
    });
    const body = new URLSearchParams();
    body.set('username', loginRequest.email);
    return this.http.post<void>(environment.apiUrl+'/ott/generate',body.toString(),{ headers });
  }
  
}
