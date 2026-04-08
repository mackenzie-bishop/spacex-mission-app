import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SpaceXLaunch } from '../models/launch.model';

@Injectable({
  providedIn: 'root'
})
export class SpacexService {
  private http = inject(HttpClient);
  private apiUrl = 'https://api.spacexdata.com/v4/launches';

  getLaunches(): Observable<SpaceXLaunch[]> {
    return this.http.get<SpaceXLaunch[]>(this.apiUrl);
  }
}
