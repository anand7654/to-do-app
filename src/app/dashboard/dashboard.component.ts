import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { TaskCardComponent } from '../task-card/task-card.component';
import { TaskCategory } from '../model/task-category.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NgFor, TaskCardComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
//for date and time 
   today!: string;

  ngOnInit() {
    const date = new Date();

    const day = date.getDate();
    const month = date.toLocaleString('en-US', { month: 'short' });

    this.today = `${day} ${month}`;
  }

  categories: TaskCategory[] = [
    { title: 'Health',  icon: '💜', bgColor: '#F2F4FF' },
    { title: 'Work', icon: '🟢', bgColor: '#ECFBF2' },
    { title: 'Others', icon: '📁', bgColor: '#F5F5F5' }
  ];
}
