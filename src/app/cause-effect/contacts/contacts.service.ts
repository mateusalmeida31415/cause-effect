import { Injectable, signal } from '@angular/core';
import { Contact } from './contact.model';

@Injectable({
  providedIn: 'root',
})
export class ContactsService {
  
  private readonly _contacts = signal<Contact[]>([
      { id: 1,  name: "Ana Beatriz Souza",     street: "Rua das Flores, 123",         city: "Belo Horizonte",   state: "MG", country: "Brasil",   telephone: "+55 31 98888-1001", birthday: "1990-03-14" },
      { id: 2, name: "Bruno Henrique Lima",   street: "Av. Paulista, 1500",          city: "São Paulo",        state: "SP", country: "Brasil",   telephone: "+55 11 97777-2002", birthday: "1985-07-22" },
      { id: 3, name: "Carla de Fernandes",       street: "Rua da Praia, 45",            city: "Florianópolis",    state: "SC", country: "Brasil",   telephone: "+55 48 99666-3003", birthday: "1994-11-05" },
      { id: 4, name: "Diego Almeida Rocha",   street: "Av. Atlântica, 800",          city: "Rio de Janeiro",   state: "RJ", country: "Brasil",   telephone: "+55 21 98555-4004", birthday: "1988-01-30" },
      { id: 5, name: "Eduarda Martins",       street: "Rua XV de Novembro, 320",     city: "Curitiba",         state: "PR", country: "Brasil",   telephone: "+55 41 99444-5005", birthday: "1999-09-18" },
      { id: 6, name: "Felipe Nascimento",     street: "Rua do Comércio, 77",         city: "Salvador",         state: "BA", country: "Brasil",   telephone: "+55 71 98333-6006", birthday: "1992-05-09" },
      { id: 7, name: "Gabriela Torres",       street: "Av. Beira Mar, 2100",         city: "Fortaleza",        state: "CE", country: "Brasil",   telephone: "+55 85 99222-7007", birthday: "1996-12-25" },
      { id: 8, name: "Henrique Costa",        street: "Rua Sete de Setembro, 12",    city: "Porto Alegre",     state: "RS", country: "Brasil",   telephone: "+55 51 98111-8008", birthday: "1983-08-02" }
  ]);

  private readonly _selectedContact = signal<Contact | undefined>(undefined);

  readonly contacts = this._contacts.asReadonly();
  readonly selectedContact = this._selectedContact.asReadonly();

  selectContact(contact: Contact): void {
    this._selectedContact.set(contact);
  }
}
