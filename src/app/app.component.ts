import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ThemeService } from './services/theam.services';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, DashboardComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  menuOpen = false;
  currentTheme = 'light';

  constructor(private themeService: ThemeService) {}

  ngOnInit(): void {
    this.currentTheme = this.themeService.getTheme();
    this.themeService.setTheme(this.currentTheme);
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  changeTheme(theme: string) {
    this.currentTheme = theme;
    this.themeService.setTheme(theme);
    this.menuOpen = false;
  }
}
