import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Course } from '../../models/course.model';

const CATEGORY_COLORS: Record<string, string> = {
  code: 'var(--slate)', data: 'var(--gold)', design: 'var(--slate-2)', biz: 'var(--gold-dim)'
};
const CATEGORY_ICONS: Record<string, string> = {
  code: 'M8 3v4M16 3v4M4 9h16M5 6h14a1 1 0 011 1v12a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1z',
  data: 'M3 3v18h18M7 15l4-6 3 4 5-8',
  design: 'M12 3a9 9 0 010 18M3 12h18',
  biz: 'M3 21l7-14 4 8 3-6 4 12H3z'
};

@Component({
  selector: 'app-course-card',
  standalone: true,
  templateUrl: './course-card.component.html',
  styleUrl: './course-card.component.css'
})
export class CourseCardComponent {
  @Input({ required: true }) course!: Course;
  @Output() open = new EventEmitter<Course>();

  get color(): string {
    return CATEGORY_COLORS[this.course.category];
  }

  get iconPath(): string {
    return CATEGORY_ICONS[this.course.category];
  }

  get stars(): string {
    const rounded = Math.round(this.course.rating);
    return '★'.repeat(rounded) + '☆'.repeat(5 - rounded);
  }

  onOpen(): void {
    this.open.emit(this.course);
  }
}
