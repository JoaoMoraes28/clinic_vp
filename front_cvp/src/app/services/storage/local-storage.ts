import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class LocalStorage {
    getAccountName(): string | null {
        return localStorage.getItem("accountName");
    }

    getAccountEmail(): string | null {
        return localStorage.getItem("accountEmail");
    }

    getAccountRole(): string | null {
        return localStorage.getItem("accountRole");
    }

    getAccountPhoto(): string | null {
        return localStorage.getItem("accountPhoto");
    }

    getAccountChangePassword(): string | null {
        return localStorage.getItem("mustChangePassword");
    }

    getAccountId(): string | null {
        return localStorage.getItem("accountId");
    }
}
