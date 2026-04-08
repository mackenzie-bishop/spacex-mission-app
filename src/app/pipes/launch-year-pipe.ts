import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'launchYear',
  standalone: true
})
export class LaunchYearPipe implements PipeTransform {
  transform(dateUtc: string): string {
    return new Date(dateUtc).getFullYear().toString();
  }
}
