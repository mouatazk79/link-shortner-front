import { Subject } from 'rxjs';

export interface ChangeRequest<T> {
  value: T;
  response$: Subject<boolean>;
}