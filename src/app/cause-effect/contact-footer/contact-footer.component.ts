import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'footer[appFooter]',
  imports: [],
  templateUrl: './contact-footer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'mx-auto max-w-6xl px-4 pb-8 text-center text-xs text-slate-500 sm:px-6 lg:px-8'
  }
})
export class ContactFooterComponent {}
