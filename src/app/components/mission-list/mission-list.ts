import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder } from '@angular/forms';
import { SpacexService } from '../../services/spacex';
import { SpaceXLaunch } from '../../models/launch.model';
import { MissionDetailComponent } from '../mission-detail/mission-detail';
import { LaunchYearPipe } from '../../pipes/launch-year-pipe';

@Component({
  selector: 'app-mission-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MissionDetailComponent,
    LaunchYearPipe
  ],
  templateUrl: './mission-list.html',
  styleUrl: './mission-list.css'
})
export class MissionListComponent implements OnInit {
  private spacexService = inject(SpacexService);
  private fb = inject(FormBuilder);

  launches = signal<SpaceXLaunch[]>([]);
  filteredLaunches = signal<SpaceXLaunch[]>([]);
  loading = signal<boolean>(true);
  error = signal<string>('');
  selectedMission = signal<SpaceXLaunch | null>(null);

  filterForm = this.fb.group({
    search: [''],
    status: ['all']
  });

  ngOnInit(): void {
    this.loadLaunches();

    this.filterForm.valueChanges.subscribe(() => {
      this.applyFilters();
    });
  }

  loadLaunches(): void {
    this.loading.set(true);
    this.error.set('');

    this.spacexService.getLaunches().subscribe({
      next: (data) => {
        const sorted = [...data].sort(
          (a, b) => new Date(b.date_utc).getTime() - new Date(a.date_utc).getTime()
        );

        this.launches.set(sorted);
        this.filteredLaunches.set(sorted);
        this.loading.set(false);

        if (sorted.length > 0) {
          this.selectedMission.set(sorted[0]);
        }
      },
      error: () => {
        this.error.set('Failed to load SpaceX mission data.');
        this.loading.set(false);
      }
    });
  }

  applyFilters(): void {
    const allLaunches = this.launches();
    const searchTerm = (this.filterForm.get('search')?.value || '').toLowerCase().trim();
    const status = (this.filterForm.get('status')?.value || 'all').toLowerCase();

    const filtered = allLaunches.filter((launch) => {
      const matchesSearch = launch.name.toLowerCase().includes(searchTerm);

      let matchesStatus = true;
      if (status === 'success') {
        matchesStatus = launch.success === true;
      } else if (status === 'failed') {
        matchesStatus = launch.success === false;
      } else if (status === 'upcoming') {
        matchesStatus = launch.upcoming === true;
      }

      return matchesSearch && matchesStatus;
    });

    this.filteredLaunches.set(filtered);

    const current = this.selectedMission();
    if (!current || !filtered.some((m) => m.id === current.id)) {
      this.selectedMission.set(filtered.length > 0 ? filtered[0] : null);
    }
  }

  selectMission(mission: SpaceXLaunch): void {
    this.selectedMission.set(mission);
  }
}
