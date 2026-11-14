import { Injectable } from '@angular/core';
import { Address } from '../doctor/doctor';

export interface RecepcionistBase {
    id: number;
    admission_date: Date;
    must_change_password: boolean;
    name: string;
    salary: number;
    cpf: string;
    status: string;
    phone: string;
    email: string;
    photo: string | null;
    gender: string;
}

export interface RecepcionistResponseData {
    recepcionist: RecepcionistBase;
    address: Address;
}

@Injectable({
    providedIn: 'root'
})
export class Recepcionist { }
