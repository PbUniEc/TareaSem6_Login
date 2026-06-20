import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Auth } from '../services/auth';
import { map, catchError, of } from 'rxjs';

export const authGuard: CanActivateFn = () => {

  const auth = inject(Auth);

  const router = inject(Router);

  return auth.validar()
    .pipe(

      map(() => true),

      catchError(() => {

        router.navigate(['/login']);

        return of(false);

      })

    );

};