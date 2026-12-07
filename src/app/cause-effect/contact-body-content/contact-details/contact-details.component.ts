import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Contact } from '../../contacts/contact.model';
import { ContactAvatarComponent } from '../../../shared/components/contact-avatar/contact-avatar.component';


@Component({
  selector: 'section[appContactDetails]',
  imports: [DatePipe, ContactAvatarComponent],
  templateUrl: './contact-details.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'id': 'detalhes',
    'class': 'scroll-mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8',
    'aria-labelledby': 'titulo-detalhes'
  }
})
export class ContactDetailsComponent {
  readonly selectedContact = input.required<Contact | undefined>();

  protected readonly phoneHref = computed(() => {
    const raw = this.selectedContact()?.telephone ?? '';
    const sanitized = raw.replace(/[^\d+]/g, '');
    return sanitized ? `tel:${sanitized}` : null;
  });
}