import { Injectable } from '@angular/core';
import { Address } from '../doctor/doctor';

export interface AdminBase {
    id: number;
    admission_date: Date;
    primary_admin: boolean;
    must_change_password: boolean;
    name: string;
    cpf: string;
    phone: string;
    email: string;
    photo: string | null;
    gender: string;
}

export interface AdminResponseData {
    admin: AdminBase;
    address: Address;
}

@Injectable({
    providedIn: 'root'
})
export class Admin { }
