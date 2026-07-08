import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface QuizOption {
  text: string;
  correct: boolean;
}

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quiz.component.html',
  styleUrl: './quiz.component.css'
})
export class QuizComponent {
  question = 'What does CSS specificity determine?';
  options: QuizOption[] = [
    { text: 'The load order of stylesheets', correct: false },
    { text: 'Which conflicting style rule wins', correct: true },
    { text: "The browser's rendering speed", correct: false },
    { text: 'How many classes an element can have', correct: false }
  ];

  answered = signal(false);
  selected = signal<QuizOption | null>(null);

  select(opt: QuizOption): void {
    if (this.answered()) return;
    this.answered.set(true);
    this.selected.set(opt);
  }

  get feedback(): string {
    if (!this.answered()) return '';
    return this.selected()?.correct
      ? 'Correct — specificity decides which conflicting rule the browser applies.'
      : 'Not quite — specificity is what decides which conflicting rule wins.';
  }
}
