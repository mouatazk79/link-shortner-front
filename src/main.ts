import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { LoginRepository } from './app/features/login/domain/login.repository';
import { LoginApiService } from './app/features/login/infrastructure/login-api-service';
import { ShortLinkRepository } from './app/features/shortlink/domain/short-link.repository';
import { ShortLinkApi } from './app/features/shortlink/infrastructure/short-link-api';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './app/core/http/interceptors/auth-interceptor';
import { StatisticsRepository } from './app/features/analytics/domain/statistics.repository';
import { StatisticsApiService } from './app/features/analytics/infrastructure/statistics-api-service';

bootstrapApplication(App, {
  ...appConfig,
  providers: [
    ...(appConfig.providers ?? []),
    provideHttpClient(withInterceptors([authInterceptor]))
    ,
    {
      provide: LoginRepository,
      useClass: LoginApiService,
    },
     {
      provide: ShortLinkRepository,
      useClass: ShortLinkApi,
    },
    {
      provide: StatisticsRepository,
      useClass: StatisticsApiService,
    },
  ],
}).catch(err => console.error(err));
