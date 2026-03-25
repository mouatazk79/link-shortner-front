import { Observable } from "rxjs";
import { LoginRequest } from "./login-request.model";

export abstract class LoginRepository {
  abstract OttGenerate(loginRequest:LoginRequest):Observable<void>;
}