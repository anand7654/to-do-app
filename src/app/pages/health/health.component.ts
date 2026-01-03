import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface HealthHabit {
  id: number;
  title: string;
  completedToday: boolean;
  isFixed: boolean;
}

@Component({
  selector: 'app-health',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './health.component.html',
  styleUrls: ['./health.component.css']
})
export class HealthComponent implements OnInit {

  newHabit = '';
  newDailyHabit = '';

  
  private HABITS_KEY = 'health_habits';
  private CUSTOM_KEY = 'health_custom_habits';
  private STREAK_KEY = 'health_streak';

  
  defaultHabits: HealthHabit[] = [
    { id: 1, title: 'Drink 2L water', completedToday: false, isFixed: true },
    { id: 2, title: 'Morning walk (30 min)', completedToday: false, isFixed: true },
    { id: 3, title: 'Go to gym', completedToday: false, isFixed: true },
    { id: 5, title: 'Sleep before 11 PM', completedToday: false, isFixed: true }
  ];

  customHabits: HealthHabit[] = [];

  
  streak = [
    { completed: false },
    { completed: false },
    { completed: false },
    { completed: false }
  ];

  currentDayIndex = 0;

  
  ngOnInit() {
    this.loadData();
  }

  
  addHabit() {
    if (!this.newHabit.trim()) return;

    this.customHabits.unshift({
      id: Date.now(),
      title: this.newHabit,
      completedToday: false,
      isFixed: false
    });

    this.newHabit = '';
    this.saveData();
  }

 
  addDailyHabit() {
    if (!this.newDailyHabit.trim()) return;

    this.defaultHabits.push({
      id: Date.now(),
      title: this.newDailyHabit,
      completedToday: false,
      isFixed: false
    });

    this.newDailyHabit = '';
    this.saveData();
  }

 
  toggleDefaultHabit(habit: HealthHabit) {
    habit.completedToday = !habit.completedToday;
    this.checkStreak();
    this.saveData();
  }

  
  toggleCustomHabit(habit: HealthHabit) {
    habit.completedToday = !habit.completedToday;
    this.saveData();
  }

 
  deleteCustomHabit(id: number) {
    this.customHabits = this.customHabits.filter(h => h.id !== id);
    this.saveData();
  }

  
  deleteDailyHabit(id: number) {
    this.defaultHabits = this.defaultHabits.filter(h => h.id !== id);
    this.checkStreak();
    this.saveData();
  }


  checkStreak() {
    const fixedHabits = this.defaultHabits.filter(h => h.isFixed);

    if (fixedHabits.length === 0) {
      this.streak[this.currentDayIndex].completed = false;
      return;
    }

    const allDone = fixedHabits.every(h => h.completedToday);
    this.streak[this.currentDayIndex].completed = allDone;
  }

  
  private saveData() {
    localStorage.setItem(this.HABITS_KEY, JSON.stringify(this.defaultHabits));
    localStorage.setItem(this.CUSTOM_KEY, JSON.stringify(this.customHabits));
    localStorage.setItem(this.STREAK_KEY, JSON.stringify(this.streak));
  }

 
  private loadData() {
    const habits = localStorage.getItem(this.HABITS_KEY);
    const custom = localStorage.getItem(this.CUSTOM_KEY);
    const streak = localStorage.getItem(this.STREAK_KEY);

    if (habits) this.defaultHabits = JSON.parse(habits);
    if (custom) this.customHabits = JSON.parse(custom);
    if (streak) this.streak = JSON.parse(streak);
  }
}
