import { Component, signal } from '@angular/core';
import { ContactsPageComponent } from './cause-effect/contacts-page.component';

@Component({
  selector: 'app-root',
  imports: [ContactsPageComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}
