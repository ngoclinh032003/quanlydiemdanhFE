import { ApplicationConfig, provideZoneChangeDetection, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { icons } from './icons-provider';
import { provideNzIcons } from 'ng-zorro-antd/icon';
import { en_US, provideNzI18n } from 'ng-zorro-antd/i18n';
import { registerLocaleData } from '@angular/common';
import en from '@angular/common/locales/en';
import { FormsModule } from '@angular/forms';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

// ✅ Thêm các module cần thiết từ ng-zorro
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon'; // optional nếu chưa có
import { AuthInterceptor } from './interceptors/auth.interceptor';
import { PerfectScrollbarModule } from 'ngx-perfect-scrollbar';
import { ErrorHTTPInterceptor } from './interceptors/error-api-interceptor';
import { NzModalModule } from 'ng-zorro-antd/modal';


registerLocaleData(en);

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideNzIcons(icons),
    provideNzI18n(en_US),
    provideAnimationsAsync(),
    provideHttpClient(
      // Đăng ký AuthInterceptor dưới dạng hàm
      withInterceptors([AuthInterceptor,ErrorHTTPInterceptor])
    ),
    // ✅ Import các module của ng-zorro
    importProvidersFrom(
      FormsModule,
      NzLayoutModule,
      NzMenuModule,
      NzButtonModule,
      NzIconModule,
      PerfectScrollbarModule,
      NzModalModule

    )
  ]
};
