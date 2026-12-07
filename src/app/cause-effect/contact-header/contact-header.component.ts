import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'header[appHeader]',
  imports: [],
  templateUrl: './contact-header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'bg-gradient-to-r from-indigo-700 to-violet-700 text-white'
  }
})
export class ContactHeaderComponent {}
