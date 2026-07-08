import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../components/hero/hero.component';
import { CourseListComponent } from '../../components/course-list/course-list.component';
import { QuizComponent } from '../../components/quiz/quiz.component';
import { DashboardComponent } from '../../components/dashboard/dashboard.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HeroComponent, CourseListComponent, QuizComponent, DashboardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  categories = [
    { name: 'Software Craft', count: 212, note: 'code, systems, tools', icon: 'M8 3v4M16 3v4M4 9h16M5 6h14a1 1 0 011 1v12a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1z' },
    { name: 'Data & AI', count: 178, note: 'analysis, ML, models', icon: 'M3 3v18h18M7 15l4-6 3 4 5-8' },
    { name: 'Design', count: 96, note: 'UI, product, motion', icon: 'M12 3a9 9 0 010 18M3 12h18' },
    { name: 'Business', count: 150, note: 'strategy, growth, ops', icon: 'M3 21l7-14 4 8 3-6 4 12H3z' }
  ];

  steps = [
    { n: '01', title: 'Choose a trail', text: 'Pick a course or a full multi-course path toward a real outcome.' },
    { n: '02', title: 'Hit checkpoints', text: 'Short lessons, hands-on labs, and quizzes mark real progress — no infinite scroll.' },
    { n: '03', title: 'Get unstuck live', text: 'Weekly office hours and a peer trail-group keep you moving when it gets steep.' },
    { n: '04', title: 'Reach the summit', text: 'Finish with a portfolio project and a certificate that says what you can actually do.' }
  ];

  testimonials = [
    { name: 'Rhea N.', role: 'Frontend Engineer', quote: "I've started a dozen online courses and finished none of them. Ridgeline's checkpoints are the first thing that made me actually come back." },
    { name: 'Marcus O.', role: 'Data Analyst', quote: 'The trail-group office hours turned out to be the real value — got unstuck on a project in 20 minutes.' },
    { name: 'Sana K.', role: 'Product Designer', quote: "The 'elevation' framing sounds gimmicky until you realize it maps perfectly to how hard each section actually is." }
  ];

  subscribed = false;
  subscribe(event: Event): void {
    event.preventDefault();
    this.subscribed = true;
  }
}
