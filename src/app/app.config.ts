import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { apolloProvider } from './graphql/apollo.config';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';
import { provideState, provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { UsersReducer } from './store/users.reducer';
import { UsersEffects } from './store/users.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    apolloProvider,
    provideBrowserGlobalErrorListeners(),
    provideState({name: "Users", reducer: UsersReducer}),
    provideRouter(routes),
    provideStore(),
    provideEffects(UsersEffects),
  ],
};
