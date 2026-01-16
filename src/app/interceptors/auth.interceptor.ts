import { inject } from "@angular/core";

import { HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { AuthService } from "../auth/services/auth.service";


export function authInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {
  const token = inject(AuthService).token();


if (token && !req.url.endsWith('/login') && !req.url.endsWith('/register')) {
  req = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });
}

  return next(req);
}
