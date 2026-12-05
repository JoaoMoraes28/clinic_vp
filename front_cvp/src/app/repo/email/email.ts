import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Token } from '../token/token';
import { firstValueFrom } from 'rxjs';

export interface SendEmail {
    id_user: number;
    name: string;
    dest: string;
    role: 'doctor' | 'recepcionist' | 'admin';
}

export interface VerifyCode {
    id_user: number;
    role_user: 'doctor' | 'recepcionist' | 'admin';
    code: string;
}

@Injectable({
    providedIn: 'root'
})
export class Email {
    private readonly baseUrl = `${environment.baseUrlApi}/email`;
    private readonly token = inject(Token)
    private readonly http = inject(HttpClient);

    async sendEmail(credentials: SendEmail): Promise<boolean | unknown> {
        try {
            return await firstValueFrom(this.http.post<boolean>(this.baseUrl, credentials, {headers: this.token.getAuthHeaders()}))

        } catch (error) {
            return error;
        }
    }

    async verifyCode(code: VerifyCode): Promise<boolean | unknown> {
        try {
            return await firstValueFrom(this.http.post(`${this.baseUrl}/valide_code`, code, {headers: this.token.getAuthHeaders()}));

        } catch (error) {
            return error;
        }
    }
}
