import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CourseCardComponent } from '../course-card/course-card.component';
import { CourseModalComponent } from '../course-modal/course-modal.component';
import { CourseService } from '../../services/course.service';
import { Course, CourseLevel } from '../../models/course.model';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, FormsModule, CourseCardComponent, CourseModalComponent],
  templateUrl: './course-list.component.html',
  styleUrl: './course-list.component.css'
})
export class CourseListComponent {
  private readonly allCourses: Course[];
  searchTerm = signal('');
  activeLevel = signal<'all' | CourseLevel>('all');
  selectedCourse = signal<Course | null>(null);

  levels: Array<'all' | CourseLevel> = ['all', 'beginner', 'intermediate', 'advanced'];

  filteredCourses = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const level = this.activeLevel();
    return this.allCourses.filter(c => {
      const matchesLevel = level === 'all' || c.level === level;
      const matchesTerm = !term || c.title.toLowerCase().includes(term) || c.category.includes(term);
      return matchesLevel && matchesTerm;
    });
  });

  constructor(private courseService: CourseService) {
    this.allCourses = this.courseService.getAll();
  }

  setLevel(level: 'all' | CourseLevel): void {
    this.activeLevel.set(level);
  }

  openCourse(course: Course): void {
    this.selectedCourse.set(course);
  }

  closeModal(): void {
    this.selectedCourse.set(null);
  }
}
