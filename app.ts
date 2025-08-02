import { Component } from '@angular/core';
import { StudentListComponent } from './components/student-list/student-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentListComponent],
  template: `
    <h1>Welcome to Webteam Angular App</h1>
    <app-student-list></app-student-list>
  `
})
export class AppComponent {}