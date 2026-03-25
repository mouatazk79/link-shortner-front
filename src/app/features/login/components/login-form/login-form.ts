import { Component} from '@angular/core';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-login-form',
  imports: [],
  templateUrl: './login-form.html',
  styleUrl: './login-form.css',
})
export class LoginForm{


loginWithGoogle() {
  window.location.href = environment.googleAuthUrl;
}



}
