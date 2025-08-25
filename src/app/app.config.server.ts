import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import {LocalstorageServer} from './core/localstorage.server';
import {Localstorage} from './core/localstorage';


const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    {
      provide: Localstorage,
      useClass: LocalstorageServer
    }
  ]
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
