import { Component } from '@angular/core';
import { MissionListComponent } from './components/mission-list/mission-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MissionListComponent],
  template: `<app-mission-list></app-mission-list>`
})
export class AppComponent {}
