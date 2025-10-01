# Core Guards

Place route guards here (e.g., AuthGuard). Example skeleton:

```ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const isLoggedIn = true; // TODO wire with real auth state
  if (!isLoggedIn) {
    router.navigateByUrl('/login');
    return false;
  }
  return true;
};
```
