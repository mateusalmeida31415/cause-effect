import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContactHeaderComponent } from './contact-header/contact-header.component';
import { ContactListComponent } from './contact-body-content/contact-list/contact-list.component';
import { ContactFooterComponent } from './contact-footer/contact-footer.component';
import { ContactBodyContentComponent } from './contact-body-content/contact-body-content.component';
import { ContactDetailsComponent } from './contact-body-content/contact-details/contact-details.component';
import { ContactsService } from './contacts/contacts.service';
import { Contact } from './contacts/contact.model';


@Component({
  selector: 'app-contacts-page',
  imports: [ContactHeaderComponent, ContactListComponent, ContactDetailsComponent, ContactFooterComponent, ContactBodyContentComponent],
  templateUrl: './contacts-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactsPageComponent {
  private readonly contactsService = inject(ContactsService);

  readonly contacts = this.contactsService.contacts;
  readonly selectedContact = this.contactsService.selectedContact;

  onSelectContact(contact: Contact){
    this.contactsService.selectContact(contact);
  }
}
