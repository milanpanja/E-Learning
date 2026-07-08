import { Component, EventEmitter, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  @Output() themeChanged = new EventEmitter<boolean>();

  isDark = signal(false);
  menuOpen = signal(false);

  toggleTheme(): void {
    this.isDark.update(v => !v);
    this.themeChanged.emit(this.isDark());
  }

  toggleMenu(): void {
    this.menuOpen.update(v => !v);
  }
}
