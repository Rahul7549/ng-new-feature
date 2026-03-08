import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'reactive-form',
        loadComponent:()=>import('../app/share/components/reactive-form/reactive-form').then(m=>m.ReactiveForm)
    },
    {
        path:'signal-form',
        loadComponent:()=>import('../app/share/components/signal-form/signal-form').then(m=>m.SignalForm)
    }
];
