import {
  bootstrapApplication,
  provideNativeScriptHttpClient,
  provideNativeScriptRouter,
  runNativeScriptAngularApp,
} from '@nativescript/angular';
import { provideZonelessChangeDetection } from '@angular/core';
import { withInterceptorsFromDi } from '@angular/common/http';
import { provideState, provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { favoritosFeature, lecturaFeature } from './app/store/libros.reducers';
import * as librosEffects from './app/store/libros.effects';

runNativeScriptAngularApp({
  appModuleBootstrap: () => {
    return bootstrapApplication(AppComponent, {
      providers: [
        provideNativeScriptHttpClient(withInterceptorsFromDi()),
        provideNativeScriptRouter(routes),
        provideZonelessChangeDetection(),
        provideStore(),
        provideState(favoritosFeature),
        provideState(lecturaFeature),
        provideEffects(librosEffects),
      ],
    });
  },
});
