import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TaskService } from '../../services/task.services';
import { Task } from '../../model/task.model';

@Component({
  selector: 'app-work',
  standalone: true,
  imports: [CommonModule, FormsModule],   
  templateUrl: './work.component.html',
  styleUrls: ['./work.component.css']
})
export class WorkComponent {
  

  category: Task['category'] = 'Work';
  tasks: Task[] = [];
  newTask = '';

   editingTaskId: number | null = null;
  editedTitle = '';

 

  constructor(private taskService: TaskService) {
    this.loadTasks();
  }

  loadTasks() {
    this.tasks = this.taskService.getTasksByCategory(this.category);
  }

  addTask() {
    if (!this.newTask.trim()) return;

    this.taskService.addTask(this.newTask, this.category);
    this.newTask = '';
    this.loadTasks();
  }

  toggleTask(id: number) {
    this.taskService.toggleTask(id);
    this.loadTasks();
  }

  deleteTask(id: number) {
    this.taskService.deleteTask(id);
    this.loadTasks();
  }

   startEdit(task: Task) {
  this.editingTaskId = task.id;
  this.editedTitle = task.title;
}

saveEdit(taskId: number) {
  if (!this.editedTitle.trim()) return;

  this.taskService.updateTask(taskId, this.editedTitle);
  this.editingTaskId = null;
  this.loadTasks();
}

cancelEdit() {
  this.editingTaskId = null;
}
}
