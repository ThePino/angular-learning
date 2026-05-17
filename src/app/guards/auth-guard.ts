import { CanActivateFn, Router } from '@angular/router';
import { Auth as AuthService } from '../services/auth/auth';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  if (authService.getCurrentUser()) {
    return true;
  }
  const router = inject(Router);
  router.navigate(['/']);
  return false;
};
