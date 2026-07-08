import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  streak = [
    { day: 'M', done: true }, { day: 'T', done: true }, { day: 'W', done: true },
    { day: 'T', done: true }, { day: 'F', done: false }, { day: 'S', done: false }, { day: 'S', done: false }
  ];

  badges = [
    { label: 'First Summit', path: 'M12 2l3 6 6 1-4.5 4.5L18 20l-6-3-6 3 1.5-6.5L3 9l6-1z' },
    { label: '4-Day Streak', path: 'M13 2L3 14h7l-1 8 11-14h-7z' },
    { label: 'Quiz Master', path: '' }
  ];
}
