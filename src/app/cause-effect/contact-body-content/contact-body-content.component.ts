import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'main[appBody]',
  imports: [],
  templateUrl: './contact-body-content.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8'
  }
})
export class ContactBodyContentComponent {

}
