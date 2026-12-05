import { Routes } from '@angular/router';
import { Login } from './features/login/login';
import { NotFound } from './features/not-found/not-found';
import { MainLayout } from './layout/main-layout/main-layout';
import { Agenda } from './features/recepcionist/agenda/agenda';
import { Patients } from './features/recepcionist/patients/patients';
import { RegisterPatient } from './features/recepcionist/register-patient/register-patient';
import { UserProfile } from './layout/user-profile/user-profile';

export const routes: Routes = [
    {
        path: '',
        component: Login,
        title: 'Login'
    },
    {
        path: 'auth',
        component: Login,
        title: 'Login'
    },
    {
        path: 'profile',
        component: MainLayout,
        title: 'Perfil',
        children: [
            {
                path: 'user_profile',
                component: UserProfile
            }
        ]
    },
    {
        path: 'recepcionist',
        component: MainLayout,
        title: 'Clínica VP | Recepção',
        children: [
            {
                path: 'agenda',
                component: Agenda
            },
            {
                path: 'patients/:open-modal',
                component: Patients
            },
            {
                path: 'register_patient',
                component: RegisterPatient
            },
            {
                path: 'register_patient/:id_patient',
                component: RegisterPatient
            }
        ]
    },
    {
        path: '**',
        component: NotFound,
        title: 'Login'
    }
];
