import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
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
  selector: 'app-course-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-modal.component.html',
  styleUrl: './course-modal.component.css'
})
export class CourseModalComponent {
  @Input() course: Course | null = null;
  @Output() close = new EventEmitter<void>();
  enrolled = false;

  get color(): string {
    return this.course ? CATEGORY_COLORS[this.course.category] : 'var(--gold)';
  }
  get iconPath(): string {
    return this.course ? CATEGORY_ICONS[this.course.category] : '';
  }

  onEnroll(): void {
    this.enrolled = true;
  }

  onClose(): void {
    this.enrolled = false;
    this.close.emit();
  }
}
