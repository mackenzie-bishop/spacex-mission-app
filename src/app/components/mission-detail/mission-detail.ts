import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SpaceXLaunch } from '../../models/launch.model';
import { LaunchYearPipe } from '../../pipes/launch-year-pipe';

@Component({
  selector: 'app-mission-detail',
  standalone: true,
  imports: [CommonModule, LaunchYearPipe],
  templateUrl: './mission-detail.html',
  styleUrl: './mission-detail.css'
})
export class MissionDetailComponent {
  @Input() mission: SpaceXLaunch | null = null;
}
