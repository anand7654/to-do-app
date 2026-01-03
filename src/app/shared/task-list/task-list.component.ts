import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgFor, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../../model/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [NgFor, NgClass, FormsModule],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent {

  @Input() tasks: Task[] = [];
  @Output() add = new EventEmitter<string>();
  @Output() toggle = new EventEmitter<number>();
  @Output() remove = new EventEmitter<number>();

  newTask = '';

  addTask() {
    if (!this.newTask.trim()) return;
    this.add.emit(this.newTask);
    this.newTask = '';
  }
}
