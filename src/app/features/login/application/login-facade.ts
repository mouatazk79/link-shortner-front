import { inject, Injectable, signal  } from '@angular/core';
import { LoginRepository } from '../domain/login.repository';
import { LoginRequest } from '../domain/login-request.model';

@Injectable({
  providedIn: 'root',
})
export class LoginFacade {
  private loginRepository=inject(LoginRepository)


  
}
