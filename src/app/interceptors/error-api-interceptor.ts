import { HttpErrorResponse, HttpEvent, HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalService } from "ng-zorro-antd/modal";
import { Observable, catchError, tap, throwError, switchMap, from } from 'rxjs';
import { LoginService } from '../services/login.service';

export function ErrorHTTPInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> {
  const router = inject(Router);
  const message = inject(NzMessageService);
  const nzModal = inject(NzModalService);
  const loginService = inject(LoginService);

  return next(req).pipe(
    tap(event => {
      console.log('DATA =>>>>>>', JSON.stringify(event));
    }),
    catchError((error: HttpErrorResponse) => {
      console.log(error.message);

      if ((error.status === 401 || error.status === 403) &&
        (!error.url?.includes("/api/v1/login") && !error.url?.includes("/api/v1/registration"))) {
        message.warning('Phiên làm việc bị hết hạn, yêu cầu đăng nhập lại');
        loginService.logout();
      } else if (error.status === 404) {
        router.navigateByUrl('/admin/404-not-found');
      } else {
        message.warning(error.message);

        if (error instanceof HttpErrorResponse && !(error.error instanceof ErrorEvent)) {
          if (error.error instanceof Blob && error.error.type === 'application/json') {
            return from(error.error.text()).pipe(
              switchMap((text) => {
                let errorDesc = '';
                try {
                  errorDesc = JSON.parse(text).edesc;
                } catch (e) {
                  errorDesc = 'Lỗi không xác định.';
                }

                nzModal.error({
                  nzTitle: 'Thông báo lỗi !',
                  nzContent: errorDesc
                });

                return throwError(() => error);
              })
            );
          } else {
            const errorDesc = error?.error?.edesc || 'Lỗi không xác định.';
            nzModal.error({
              nzTitle: 'Thông báo lỗi !',
              nzContent: errorDesc
            });
          }
        }
      }

      return throwError(() => error);
    })
  );
}
