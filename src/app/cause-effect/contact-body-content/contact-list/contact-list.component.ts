import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Contact } from '../../contacts/contact.model';
import { ContactAvatarComponent } from '../../../shared/components/contact-avatar/contact-avatar.component';

@Component({
  selector: 'section[appContactList]',
  imports: [ContactAvatarComponent],
  templateUrl: './contact-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-labelledby': 'titulo-lista',
    'class': 'h-fit rounded-2xl border border-slate-200 bg-white p-3 shadow-sm md:sticky md:top-4'
  }
})
export class ContactListComponent {
  readonly contacts = input.required<Contact[]>();
  readonly selectedContact = input.required<Contact | undefined>();
  readonly onSelected = output<Contact>();

  // Define qual é o usuário no qual devemos mostrar as informações
  // Depois que clicamos no botão com o nome do usuário
  onClick(contact: Contact){
    this.onSelected.emit(contact);
  }
  
}
