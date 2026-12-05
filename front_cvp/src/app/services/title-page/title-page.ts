import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class TitlePage {
    private titlePage = new BehaviorSubject<string>("");

    getTitlePage(): Observable<string> {
        return this.titlePage.asObservable();
    }

    setTitlePage(title: string): void {
        switch (title) {
            case '/recepcionist/agenda': this.titlePage.next('Consultas Agendadas'); break;
            case '/recepcionist/patients/true': this.titlePage.next('Agendar Consulta'); break;
            case '/recepcionist/patients/false': this.titlePage.next('Pacientes'); break;
            case '/recepcionist/register_patient': this.titlePage.next('Cadastrar Paciente'); break;
            case '/profile/user_profile': this.titlePage.next('Perfil'); break;
            default: {
                if (title.includes('/recepcionist/register_patient/')) {
                    this.titlePage.next('Editar Paciente');
                }
            }
        }
    }
}
