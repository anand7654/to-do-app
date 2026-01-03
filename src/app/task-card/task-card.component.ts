import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { TaskCategory } from '../model/task-category.model';

@Component({
  selector: 'app-task-card',
  standalone: true,
  templateUrl: './task-card.component.html',
  styleUrls: ['./task-card.component.css']
})
export class TaskCardComponent {

  @Input() category!: TaskCategory;

  constructor(private router: Router) {}

  goToCategory() {
    if (this.category.title === 'Work') {
      this.router.navigate(['/work']);
    }
    if (this.category.title === 'Health') {
      this.router.navigate(['/Health']);
    }
    if (this.category.title === 'Others') {
      this.router.navigate(['/others']);
    }
    if (this.category.title === 'Mental Health') {
      this.router.navigate(['/mentalhealth']);
    }
  }
}
