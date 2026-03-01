import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { Component } from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners()],
};
