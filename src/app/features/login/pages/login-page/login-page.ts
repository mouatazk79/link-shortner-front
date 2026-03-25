import { Component, inject } from '@angular/core';
import { LoginFacade } from '../../application/login-facade';
import { LoginForm } from "../../components/login-form/login-form";

@Component({
  selector: 'app-login-page',
  imports: [LoginForm],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage  {
  facade=inject(LoginFacade)
  print(value:any){
    console.log(value)
  }

}
