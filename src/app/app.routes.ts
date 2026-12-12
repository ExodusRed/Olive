import { Routes } from '@angular/router';
import { App } from './app';
import { Contact } from './components/contact/contact';

export const routes: Routes = [
    {path: "home", component: App},
    {path: "Contacts", component: Contact}
];
