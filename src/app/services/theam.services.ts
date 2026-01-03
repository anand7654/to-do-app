import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

   private themeKey = 'app-theme';

  setTheme(theme: string) {
    // REMOVE all themes first
   // document.body.classList.remove('light', 'dark', 'white');

    // ADD selected theme
    document.body.classList.add(theme);

    // SAVE
    localStorage.setItem(this.themeKey, theme);
  }

  getTheme(): string {
    return localStorage.getItem(this.themeKey) || 'light';
  }

  loadTheme() {
    const theme = this.getTheme();
    this.setTheme(theme);
  }
  

}
