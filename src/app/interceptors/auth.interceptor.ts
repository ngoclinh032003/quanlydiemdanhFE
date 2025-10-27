import { HttpEvent, HttpRequest, HttpInterceptorFn, HttpHandlerFn } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TokenStorageService } from '../services/token-storage-service';
import { inject } from '@angular/core';

// Định nghĩa AuthInterceptor như một hàm, với kiểu HttpInterceptorFn
export const AuthInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn): Observable<HttpEvent<any>> => {
  const tokenService = inject(TokenStorageService);  // Lấy dịch vụ TokenStorageService
  const token = tokenService.getToken();

  if (token) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(cloned);  // Gọi next() thay vì next.handle()
  }
  return next(req);  // Gọi next() thay vì next.handle()
};
