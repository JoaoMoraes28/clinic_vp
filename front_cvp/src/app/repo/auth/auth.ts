import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { firstValueFrom } from 'rxjs';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { AdminResponseData } from '../admin/admin';
import { RecepcionistResponseData } from '../recepcionist/recepcionist';
import { DoctorData } from '../doctor/doctor';
import { Token } from '../token/token';

export interface CredentialsLogin {
    email: string;
    password: string;
}

export interface ResponseLogin {
    token: string;
    photo: string;
    must_change_password: boolean
}

export interface TokenDatas {
    sub: number;
    role: string;
    name: string;
    email: string;
    iat: Date;
    exp: Date;
}

export interface TypeAdminProfile {
    role: 'admin';
    employee: AdminResponseData
}

export interface TypeRecepcionistProfile {
    role: 'recepcionist';
    employee: RecepcionistResponseData
}

export interface TypeDoctorProfile {
    role: 'doctor';
    employee: DoctorData
}

export type ProfileData = TypeAdminProfile | TypeRecepcionistProfile | TypeDoctorProfile;

@Injectable({
    providedIn: 'root'
})
export class Auth {
    private readonly baseUrl = `${environment.baseUrlApi}/auth`;
    private readonly http = inject(HttpClient);
    private readonly token = inject(Token);

    async getProfileData(): Promise<ProfileData | false | HttpErrorResponse> {
        try {
            return await firstValueFrom(this.http.get<ProfileData>(`${this.baseUrl}/me`, { headers: this.token.getAuthHeaders() }));

        } catch (error) {
            if (error instanceof HttpErrorResponse) {
                return error;
            }

            return false;
        }
    }

    async postLogin(credentials: CredentialsLogin): Promise<ResponseLogin | HttpErrorResponse | false> {
        try {
            return await firstValueFrom(this.http.post<ResponseLogin>(`${this.baseUrl}/login`, credentials));

        } catch (error) {
            if (error instanceof HttpErrorResponse) {
                return error;
            }

            return false;
        }
    }

}
