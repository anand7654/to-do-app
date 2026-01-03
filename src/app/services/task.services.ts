import { Injectable } from '@angular/core';
import { Task } from '../model/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {

  private tasks: Task[] = [];

  // Get tasks for a specific page
  getTasksByCategory(category: Task['category']) {
    return this.tasks.filter(t => t.category === category);
  }

  // Add task for current page
  addTask(title: string, category: Task['category']) {
    this.tasks.push({
      id: Date.now(),
      title,
      category,
      completed: false,
      createdAt: new Date()
    });
  }

  // Toggle task status
  toggleTask(id: number) {
    const task = this.tasks.find(t => t.id === id);
    if (task) task.completed = !task.completed;
  }

  // Delete task
  deleteTask(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }

  // ✅ ADD THIS METHOD (EDIT TASK)
  updateTask(id: number, newTitle: string) {
    const task = this.tasks.find(t => t.id === id);
    if (task && newTitle.trim()) {
      task.title = newTitle;
    }
  }
}
